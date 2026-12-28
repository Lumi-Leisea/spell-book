import type { SpindleFrontendContext } from "lumiverse-spindle-types";
import { autoPaginateEntry } from "../shared/pagination.js";
import { isBookInScope, getVisibleFloatingBooks } from "../shared/scope.js";
import { normalizeSettings, normalizeState } from "../shared/state.js";
import {
  DEFAULT_SETTINGS,
  MAX_FLOATING_BOOKS,
  createDefaultWindowState,
  type ActiveChatContext,
  type BackendToFrontendMessage,
  type BookScope,
  type FrontendToBackendMessage,
  type SpellBook,
  type SpellBookSettings,
  type SpellBookState,
  type SpellEntry,
  type SpellIconId,
} from "../shared/types.js";

const EXTENSION_TAG = "[Spell Book]";

export function requireFrontendUuid(ctx: SpindleFrontendContext): () => string {
  const cap = ctx.host?.capabilities?.["frontend-uuid-v1"] ?? 0;
  const uuidApi = ctx.uuid;
  if (!uuidApi || cap < 1) {
    throw new Error(`${EXTENSION_TAG} Requires Lumiverse host capability 'frontend-uuid-v1'.`);
  }
  return () => uuidApi.v7();
}

export class SpellBookStore {
  private state: SpellBookState = {
    schemaVersion: 1,
    books: [],
    settings: { ...DEFAULT_SETTINGS },
    lastActiveBookId: null,
  };
  private loaded = false;
  private activeContext: ActiveChatContext = { chatId: null, characterId: null };
  private readonly listeners = new Set<() => void>();
  private readonly clientId: string;
  private readonly generateId: () => string;
  private saveTimer: ReturnType<typeof setTimeout> | null = null;
  private unsubBackend: (() => void) | null = null;
  private unsubStateSelector: (() => void) | null = null;
  private unsubChatSwitched: (() => void) | null = null;
  private destroyed = false;

  constructor(private readonly ctx: SpindleFrontendContext) {
    this.generateId = requireFrontendUuid(ctx);
    this.clientId = this.generateId();
  }

  start(): void {
    this.readActiveChatFromHost();

    this.unsubBackend = this.ctx.onBackendMessage((raw: unknown) => {
      if (this.destroyed || !raw || typeof raw !== "object") return;
      const msg = raw as BackendToFrontendMessage;
      if (msg.type === "spellbook:state") {
        // Ignore our own echoed save if we already have newer local state
        if (msg.sourceClientId === this.clientId && this.loaded) {
          return;
        }
        const normalized = normalizeState(msg.state, this.generateId);
        if (normalized) {
          this.state = normalized;
          this.loaded = true;
          this.emit();
        }
      }
    });

    if (this.ctx.state?.subscribe) {
      this.unsubStateSelector = this.ctx.state.subscribe<ActiveChatContext | null>(
        "chat.active",
        (val) => {
          if (this.destroyed) return;
          this.setActiveContext({
            chatId: val?.chatId ?? null,
            characterId: val?.characterId ?? null,
            avatarImageId: val?.avatarImageId ?? null,
          });
        },
      );
    }

    if (this.ctx.events?.on) {
      this.unsubChatSwitched = this.ctx.events.on("CHAT_SWITCHED", (payload: unknown) => {
        if (this.destroyed) return;
        const p = payload as { chatId?: string | null } | undefined;
        // Re-read full chat.active (includes characterId) if selector exists, otherwise update chatId
        if (this.ctx.state?.get) {
          this.readActiveChatFromHost();
        } else {
          this.setActiveContext({
            ...this.activeContext,
            chatId: p?.chatId ?? null,
          });
        }
      });
    }

    const loadMsg: FrontendToBackendMessage = {
      type: "spellbook:load",
      requestId: this.generateId(),
    };
    this.ctx.sendToBackend(loadMsg);
  }

  destroy(): void {
    this.destroyed = true;
    if (this.saveTimer) {
      clearTimeout(this.saveTimer);
      this.saveTimer = null;
    }
    this.unsubBackend?.();
    this.unsubStateSelector?.();
    this.unsubChatSwitched?.();
    this.listeners.clear();
  }

  private readActiveChatFromHost(): void {
    try {
      const current = this.ctx.state?.get<ActiveChatContext | null>("chat.active");
      if (current) {
        this.activeContext = {
          chatId: current.chatId ?? null,
          characterId: current.characterId ?? null,
          avatarImageId: current.avatarImageId ?? null,
        };
      }
    } catch {
      // Older host without chat.active selector
    }
  }

  setActiveContext(next: ActiveChatContext): void {
    if (
      next.chatId === this.activeContext.chatId &&
      next.characterId === this.activeContext.characterId
    ) {
      return;
    }
    this.activeContext = {
      chatId: next.chatId ?? null,
      characterId: next.characterId ?? null,
      avatarImageId: next.avatarImageId ?? null,
    };
    this.emit();
  }

  subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private emit(): void {
    for (const listener of this.listeners) {
      listener();
    }
  }

  private scheduleSave(immediate = false): void {
    if (this.destroyed) return;
    if (this.saveTimer) {
      clearTimeout(this.saveTimer);
      this.saveTimer = null;
    }
    const push = () => {
      if (this.destroyed) return;
      const msg: FrontendToBackendMessage = {
        type: "spellbook:save",
        state: structuredClone(this.state),
        requestId: this.generateId(),
        clientId: this.clientId,
      };
      this.ctx.sendToBackend(msg);
    };
    if (immediate) {
      push();
    } else {
      this.saveTimer = setTimeout(push, 180);
    }
  }

  isLoaded(): boolean {
    return this.loaded;
  }

  getState(): SpellBookState {
    return this.state;
  }

  getActiveContext(): ActiveChatContext {
    return this.activeContext;
  }

  getBook(bookId: string | null): SpellBook | undefined {
    if (!bookId) return undefined;
    return this.state.books.find((b) => b.id === bookId);
  }

  getMaxFloatingBooks(): number {
    return this.state.settings.showFloatingLauncher ? MAX_FLOATING_BOOKS - 1 : MAX_FLOATING_BOOKS;
  }

  getVisibleFloatingBooks(): SpellBook[] {
    return getVisibleFloatingBooks(
      this.state.books,
      this.activeContext,
      this.getMaxFloatingBooks(),
    );
  }

  toggleQuickOpen(): { opened: boolean; bookId: string | null } {
    const openVisible = this.getVisibleFloatingBooks();
    if (openVisible.length > 0) {
      for (const b of openVisible) {
        b.windowState.isOpen = false;
      }
      this.emit();
      this.scheduleSave(true);
      return { opened: false, bookId: null };
    }

    const inScopeBooks = this.state.books.filter((b) => isBookInScope(b, this.activeContext));
    const preferred =
      inScopeBooks.find((b) => b.id === this.state.lastActiveBookId) ?? inScopeBooks[0] ?? null;
    if (!preferred) {
      return { opened: false, bookId: null };
    }
    preferred.windowState.isOpen = true;
    this.state.lastActiveBookId = preferred.id;
    this.emit();
    this.scheduleSave(true);
    return { opened: true, bookId: preferred.id };
  }

  // ---------- Mutations ----------

  createBook(options: {
    name: string;
    scope: BookScope;
    icon?: SpellIconId;
    openImmediately?: boolean;
    scopeTargetLabel?: string | null;
  }): SpellBook {
    const now = new Date().toISOString();
    const bookId = this.generateId();
    const entryId = this.generateId();
    const pageId = this.generateId();

    let scopeTargetId: string | null = null;
    if (options.scope === "character") {
      scopeTargetId = this.activeContext.characterId;
    } else if (options.scope === "chat") {
      scopeTargetId = this.activeContext.chatId;
    }

    const win = createDefaultWindowState(this.state.books.length);
    win.activeEntryId = entryId;
    if (options.openImmediately) {
      const openInScope = this.getVisibleFloatingBooks().length;
      win.isOpen = openInScope < this.getMaxFloatingBooks();
    }

    const book: SpellBook = {
      id: bookId,
      name: options.name.trim() || "New Spell Book",
      icon: options.icon ?? "book",
      scope: scopeTargetId ? options.scope : "global",
      scopeTargetId: scopeTargetId ?? null,
      scopeTargetLabel: scopeTargetId ? (options.scopeTargetLabel ?? null) : null,
      backgroundUrl: null,
      backgroundBlur: 4,
      backgroundOpacity: 0.25,
      accentColor: null,
      shortcut: null,
      entries: [
        {
          id: entryId,
          title: "First Page",
          icon: "feather",
          pages: [{ id: pageId, content: `# ${options.name.trim() || "New Spell Book"}\n\nStart writing your notes here...` }],
          updatedAt: now,
        },
      ],
      windowState: win,
      createdAt: now,
      updatedAt: now,
    };

    this.state.books.push(book);
    this.state.lastActiveBookId = book.id;
    this.emit();
    this.scheduleSave(true);
    return book;
  }

  duplicateBook(bookId: string): SpellBook | null {
    const source = this.getBook(bookId);
    if (!source) return null;
    const now = new Date().toISOString();
    const clone: SpellBook = {
      ...structuredClone(source),
      id: this.generateId(),
      name: `${source.name} (Copy)`,
      createdAt: now,
      updatedAt: now,
      windowState: {
        ...createDefaultWindowState(this.state.books.length),
        isOpen: false,
      },
      entries: source.entries.map((e) => ({
        ...structuredClone(e),
        id: this.generateId(),
        pages: e.pages.map((p) => ({ id: this.generateId(), content: p.content })),
      })),
    };
    clone.windowState.activeEntryId = clone.entries[0]?.id ?? null;
    this.state.books.push(clone);
    this.emit();
    this.scheduleSave(true);
    return clone;
  }

  deleteBook(bookId: string): void {
    const idx = this.state.books.findIndex((b) => b.id === bookId);
    if (idx === -1) return;
    this.state.books.splice(idx, 1);
    if (this.state.lastActiveBookId === bookId) {
      this.state.lastActiveBookId = this.state.books[0]?.id ?? null;
    }
    this.emit();
    this.scheduleSave(true);
  }

  updateBook(bookId: string, patch: Partial<Omit<SpellBook, "id" | "entries" | "windowState">>): void {
    const book = this.getBook(bookId);
    if (!book) return;
    Object.assign(book, patch, { updatedAt: new Date().toISOString() });
    if (book.scope === "global") {
      book.scopeTargetId = null;
      book.scopeTargetLabel = null;
    }
    this.emit();
    this.scheduleSave();
  }

  bindBookScope(bookId: string, scope: BookScope, customLabel?: string | null): boolean {
    const book = this.getBook(bookId);
    if (!book) return false;
    if (scope === "global") {
      book.scope = "global";
      book.scopeTargetId = null;
      book.scopeTargetLabel = null;
    } else if (scope === "character") {
      if (!this.activeContext.characterId) return false;
      book.scope = "character";
      book.scopeTargetId = this.activeContext.characterId;
      book.scopeTargetLabel = customLabel ?? book.scopeTargetLabel ?? null;
    } else if (scope === "chat") {
      if (!this.activeContext.chatId) return false;
      book.scope = "chat";
      book.scopeTargetId = this.activeContext.chatId;
      book.scopeTargetLabel = customLabel ?? book.scopeTargetLabel ?? null;
    }
    book.updatedAt = new Date().toISOString();
    this.emit();
    this.scheduleSave(true);
    return true;
  }

  setBookOpen(bookId: string, open: boolean): { ok: boolean; reason?: string } {
    const book = this.getBook(bookId);
    if (!book) return { ok: false, reason: "Book not found." };
    if (open) {
      if (!isBookInScope(book, this.activeContext)) {
        return {
          ok: false,
          reason: "This book is scoped to a different chat or character. Open it inline in the Drawer or switch to its scope.",
        };
      }
      const currentlyOpen = this.getVisibleFloatingBooks();
      const maxFloating = this.getMaxFloatingBooks();
      if (!book.windowState.isOpen && currentlyOpen.length >= maxFloating) {
        return {
          ok: false,
          reason: `Up to ${maxFloating} floating books can be open at once${this.state.settings.showFloatingLauncher ? " while the floating launcher is enabled" : ""}. Close one first.`,
        };
      }
      book.windowState.isOpen = true;
      this.state.lastActiveBookId = book.id;
    } else {
      book.windowState.isOpen = false;
    }
    this.emit();
    this.scheduleSave(true);
    return { ok: true };
  }

  updateWindowState(bookId: string, patch: Partial<SpellBook["windowState"]>, immediate = false): void {
    const book = this.getBook(bookId);
    if (!book) return;
    Object.assign(book.windowState, patch);
    this.emit();
    this.scheduleSave(immediate);
  }

  // ---------- Entry & Page Mutations ----------

  createEntry(bookId: string, title = "New Note", icon: SpellIconId = "scroll"): SpellEntry | null {
    const book = this.getBook(bookId);
    if (!book) return null;
    const now = new Date().toISOString();
    const entry: SpellEntry = {
      id: this.generateId(),
      title: title.trim() || "New Note",
      icon,
      pages: [{ id: this.generateId(), content: `# ${title.trim() || "New Note"}\n\n` }],
      updatedAt: now,
    };
    book.entries.push(entry);
    book.windowState.activeEntryId = entry.id;
    book.windowState.activePageIndex = 0;
    book.updatedAt = now;
    this.emit();
    this.scheduleSave(true);
    return entry;
  }

  updateEntry(bookId: string, entryId: string, patch: Partial<Pick<SpellEntry, "title" | "icon">>): void {
    const book = this.getBook(bookId);
    const entry = book?.entries.find((e) => e.id === entryId);
    if (!book || !entry) return;
    if (typeof patch.title === "string") {
      entry.title = patch.title.trim() || "Untitled Note";
    }
    if (patch.icon) {
      entry.icon = patch.icon;
    }
    entry.updatedAt = new Date().toISOString();
    book.updatedAt = entry.updatedAt;
    this.emit();
    this.scheduleSave();
  }

  deleteEntry(bookId: string, entryId: string): void {
    const book = this.getBook(bookId);
    if (!book) return;
    const idx = book.entries.findIndex((e) => e.id === entryId);
    if (idx === -1) return;
    book.entries.splice(idx, 1);
    if (book.windowState.activeEntryId === entryId) {
      const next = book.entries[Math.min(idx, book.entries.length - 1)] ?? null;
      book.windowState.activeEntryId = next?.id ?? null;
      book.windowState.activePageIndex = 0;
    }
    book.updatedAt = new Date().toISOString();
    this.emit();
    this.scheduleSave(true);
  }

  reorderEntry(bookId: string, fromEntryId: string, toEntryId: string): void {
    const book = this.getBook(bookId);
    if (!book || fromEntryId === toEntryId) return;
    const fromIdx = book.entries.findIndex((e) => e.id === fromEntryId);
    const toIdx = book.entries.findIndex((e) => e.id === toEntryId);
    if (fromIdx === -1 || toIdx === -1) return;
    const [moved] = book.entries.splice(fromIdx, 1);
    if (!moved) return;
    book.entries.splice(toIdx, 0, moved);
    book.updatedAt = new Date().toISOString();
    this.emit();
    this.scheduleSave(true);
  }

  moveEntryToBook(fromBookId: string, entryId: string, targetBookId: string): boolean {
    if (fromBookId === targetBookId) return false;
    const fromBook = this.getBook(fromBookId);
    const targetBook = this.getBook(targetBookId);
    if (!fromBook || !targetBook) return false;
    const idx = fromBook.entries.findIndex((e) => e.id === entryId);
    if (idx === -1) return false;
    const [entry] = fromBook.entries.splice(idx, 1);
    if (!entry) return false;

    targetBook.entries.push(entry);
    targetBook.windowState.activeEntryId = entry.id;
    targetBook.windowState.activePageIndex = 0;

    if (fromBook.windowState.activeEntryId === entryId) {
      fromBook.windowState.activeEntryId = fromBook.entries[0]?.id ?? null;
      fromBook.windowState.activePageIndex = 0;
    }
    const now = new Date().toISOString();
    fromBook.updatedAt = now;
    targetBook.updatedAt = now;
    this.emit();
    this.scheduleSave(true);
    return true;
  }

  setPageContent(bookId: string, entryId: string, pageIndex: number, content: string): void {
    const book = this.getBook(bookId);
    const entry = book?.entries.find((e) => e.id === entryId);
    if (!book || !entry) return;
    const page = entry.pages[pageIndex];
    if (!page) return;
    page.content = content;
    entry.updatedAt = new Date().toISOString();
    book.updatedAt = entry.updatedAt;
    this.emit();
    this.scheduleSave();
  }

  addPage(bookId: string, entryId: string): void {
    const book = this.getBook(bookId);
    const entry = book?.entries.find((e) => e.id === entryId);
    if (!book || !entry) return;
    entry.pages.push({ id: this.generateId(), content: "" });
    book.windowState.activePageIndex = entry.pages.length - 1;
    entry.updatedAt = new Date().toISOString();
    book.updatedAt = entry.updatedAt;
    this.emit();
    this.scheduleSave(true);
  }

  deletePage(bookId: string, entryId: string, pageIndex: number): void {
    const book = this.getBook(bookId);
    const entry = book?.entries.find((e) => e.id === entryId);
    if (!book || !entry || entry.pages.length <= 1) return;
    entry.pages.splice(pageIndex, 1);
    book.windowState.activePageIndex = Math.min(pageIndex, entry.pages.length - 1);
    entry.updatedAt = new Date().toISOString();
    book.updatedAt = entry.updatedAt;
    this.emit();
    this.scheduleSave(true);
  }

  autoPaginate(bookId: string, entryId: string): boolean {
    const book = this.getBook(bookId);
    const entry = book?.entries.find((e) => e.id === entryId);
    if (!book || !entry) return false;
    const changed = autoPaginateEntry(entry, this.state.settings.paginateCharLimit, this.generateId);
    if (changed) {
      book.windowState.activePageIndex = Math.min(
        book.windowState.activePageIndex,
        Math.max(0, entry.pages.length - 1),
      );
      entry.updatedAt = new Date().toISOString();
      book.updatedAt = entry.updatedAt;
      this.emit();
      this.scheduleSave(true);
    }
    return changed;
  }

  // ---------- Settings & Import/Export ----------

  updateSettings(patch: Partial<SpellBookSettings>): void {
    this.state.settings = normalizeSettings({ ...this.state.settings, ...patch });
    this.emit();
    this.scheduleSave(true);
  }

  exportStateJson(): string {
    return JSON.stringify(this.state, null, 2);
  }

  importStateJson(rawJson: string): { ok: boolean; error?: string } {
    try {
      const parsed = JSON.parse(rawJson);
      const normalized = normalizeState(parsed, this.generateId);
      if (!normalized) {
        return { ok: false, error: "JSON does not contain a valid Spell Book backup." };
      }
      this.state = normalized;
      this.loaded = true;
      this.emit();
      this.scheduleSave(true);
      return { ok: true };
    } catch (err) {
      return { ok: false, error: err instanceof Error ? err.message : "Invalid JSON." };
    }
  }

  resetToDefault(): void {
    const msg: FrontendToBackendMessage = {
      type: "spellbook:reset",
      requestId: this.generateId(),
      clientId: this.clientId,
    };
    this.ctx.sendToBackend(msg);
  }
}
