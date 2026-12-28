import { SPELL_ICON_IDS, SPELL_ICON_LABELS, renderIconSvg } from "../shared/icons.js";
import {
  filterBooksByScope,
  getBookScopeDescription,
  getScopeLabel,
  isBookInScope,
  shortId,
  type ScopeFilter,
} from "../shared/scope.js";
import {
  type BookScope,
  type PageAnimationStyle,
  type SpellIconId,
  type TouchScrollPreference,
} from "../shared/types.js";
import { SpellBookView } from "./book-view.js";
import type { SpellBookStore } from "./store.js";

export interface DrawerViewOptions {
  root: HTMLElement;
  store: SpellBookStore;
  canFloatWidgets: () => boolean;
}

function readMediaAsDataUrl(file: File): Promise<{ url: string; mime: string }> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Failed to read file."));
    reader.onload = () => {
      const dataUrl = typeof reader.result === "string" ? reader.result : "";
      if (!dataUrl) {
        reject(new Error("Empty file data."));
        return;
      }
      // Preserve animated GIFs and videos directly without canvas rasterization
      if (file.type === "image/gif" || file.type.startsWith("video/") || typeof Image === "undefined") {
        resolve({ url: dataUrl, mime: file.type || "image/png" });
        return;
      }
      const img = new Image();
      img.onload = () => {
        try {
          const maxDim = 256;
          let width = img.width;
          let height = img.height;
          if (width > maxDim || height > maxDim) {
            const scale = Math.min(maxDim / width, maxDim / height);
            width = Math.round(width * scale);
            height = Math.round(height * scale);
          }
          const canvas = document.createElement("canvas");
          canvas.width = width;
          canvas.height = height;
          const ctx2d = canvas.getContext("2d");
          if (!ctx2d) {
            resolve({ url: dataUrl, mime: file.type || "image/png" });
            return;
          }
          ctx2d.drawImage(img, 0, 0, width, height);
          resolve({ url: canvas.toDataURL("image/webp", 0.85), mime: "image/webp" });
        } catch {
          resolve({ url: dataUrl, mime: file.type || "image/png" });
        }
      };
      img.onerror = () => resolve({ url: dataUrl, mime: file.type || "image/png" });
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  });
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export class SpellBookDrawerView {
  private activeTab: "library" | "settings" = "library";
  private scopeFilter: ScopeFilter = "in-scope";
  private inlineBookId: string | null = null;
  private inlineView: SpellBookView | null = null;
  private statusNotice: string | null = null;
  private newBookName = "";
  private newBookScope: BookScope = "global";
  private unsubStore: (() => void) | null = null;
  private destroyed = false;

  constructor(private readonly opts: DrawerViewOptions) {
    this.unsubStore = opts.store.subscribe(() => {
      if (!this.destroyed) {
        this.render();
      }
    });
    this.render();
  }

  destroy(): void {
    this.destroyed = true;
    this.inlineView?.destroy();
    this.inlineView = null;
    this.unsubStore?.();
    this.unsubStore = null;
    this.opts.root.replaceChildren();
  }

  private render(): void {
    if (this.destroyed) return;
    const { root, store } = this.opts;

    // If an inline book is open in the drawer, let SpellBookView own its own updates unless the book was deleted
    if (this.inlineBookId) {
      if (!store.getBook(this.inlineBookId)) {
        this.closeInlineBook();
      } else if (this.inlineView) {
        return;
      }
    }

    const activeEl = typeof document !== "undefined" ? document.activeElement : null;
    if (activeEl && root.contains(activeEl) && activeEl.classList.contains("sb-new-book-input")) {
      return;
    }

    const state = store.getState();
    const activeCtx = store.getActiveContext();
    const visibleFloating = store.getVisibleFloatingBooks();
    const canFloat = this.opts.canFloatWidgets();

    const contextSummary = activeCtx.chatId
      ? `Chat ${escapeHtml(shortId(activeCtx.chatId))}${activeCtx.characterId ? ` · Char ${escapeHtml(shortId(activeCtx.characterId))}` : ""}`
      : activeCtx.characterId
        ? `Character ${escapeHtml(shortId(activeCtx.characterId))}`
        : "Home (Global scope active)";

    root.innerHTML = `
      <div class="sb-drawer">
        <div class="sb-drawer-header">
          <div class="sb-drawer-title">
            ${renderIconSvg("wizard-hat", 18)}
            <span>Spell Book</span>
          </div>
          <span class="sb-hint">${visibleFloating.length}/${store.getMaxFloatingBooks()} floating</span>
        </div>

        <div class="sb-context-bar">
          <span>${contextSummary}</span>
          ${!canFloat ? `<span style="color:#fbbf24;">Float permission off — inline mode active</span>` : ""}
        </div>

        ${
          this.statusNotice
            ? `<div class="sb-context-bar" style="border-color:var(--sb-accent);color:var(--sb-text);">
                <span>${escapeHtml(this.statusNotice)}</span>
                <button type="button" class="sb-btn sb-btn-icon" data-drawer-action="dismiss-notice">✕</button>
              </div>`
            : ""
        }

        <div class="sb-tabs" role="tablist">
          <button type="button" class="sb-tab-btn${this.activeTab === "library" ? " is-active" : ""}" data-drawer-tab="library" role="tab">Library (${state.books.length})</button>
          <button type="button" class="sb-tab-btn${this.activeTab === "settings" ? " is-active" : ""}" data-drawer-tab="settings" role="tab">Settings</button>
        </div>

        ${
          this.activeTab === "library"
            ? this.renderLibraryHtml(canFloat)
            : this.renderSettingsHtml()
        }
      </div>
    `;

    this.bindEvents();
  }

  private renderLibraryHtml(canFloat: boolean): string {
    const { store } = this.opts;
    const state = store.getState();
    const activeCtx = store.getActiveContext();

    if (!store.isLoaded()) {
      return `<div class="sb-empty">Loading your Spell Books…</div>`;
    }

    const filters: Array<{ id: ScopeFilter; label: string }> = [
      { id: "in-scope", label: "In Scope" },
      { id: "all", label: "All" },
      { id: "global", label: "Global" },
      { id: "character", label: "Character" },
      { id: "chat", label: "Chat" },
    ];

    const filteredBooks = filterBooksByScope(state.books, this.scopeFilter, activeCtx);

    const cardsHtml = filteredBooks
      .map((book) => {
        const inScope = isBookInScope(book, activeCtx);
        const isFloatingNow = book.windowState.isOpen && inScope;
        const pageTotal = book.entries.reduce((sum, e) => sum + e.pages.length, 0);
        return `
          <div class="sb-book-card${inScope ? "" : " is-out-of-scope"}">
            <div class="sb-book-card-top">
              <div style="display:flex;align-items:center;gap:7px;min-width:0;">
                ${renderIconSvg(book.icon, 16)}
                <strong style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escapeHtml(book.name)}</strong>
              </div>
              <span class="sb-scope-badge" data-scope="${book.scope}">${getScopeLabel(book.scope)}</span>
            </div>
            <div class="sb-book-card-meta">
              ${escapeHtml(getBookScopeDescription(book, activeCtx))} · ${book.entries.length} ${book.entries.length === 1 ? "note" : "notes"} (${pageTotal}p)
            </div>
            <div class="sb-book-card-actions">
              ${
                canFloat
                  ? `<button type="button" class="sb-btn${isFloatingNow ? " sb-btn-primary" : ""}" data-book-action="toggle-float" data-book-id="${escapeHtml(book.id)}" ${!inScope && !book.windowState.isOpen ? "disabled" : ""} title="${inScope ? "Toggle floating window (supports Desktop pop-out)" : "Switch to this book's chat/character to float it"}">${isFloatingNow ? "Hide Float" : "Float"}</button>`
                  : ""
              }
              <button type="button" class="sb-btn" data-book-action="open-inline" data-book-id="${escapeHtml(book.id)}">Read Here</button>
              <button type="button" class="sb-btn" data-book-action="duplicate" data-book-id="${escapeHtml(book.id)}">Duplicate</button>
              <button type="button" class="sb-btn sb-btn-danger" data-book-action="delete" data-book-id="${escapeHtml(book.id)}" ${state.books.length <= 1 ? "disabled" : ""}>Delete</button>
            </div>
          </div>
        `;
      })
      .join("");

    return `
      <div class="sb-settings-section">
        <div class="sb-label">Create New Spell Book</div>
        <input type="text" class="sb-input sb-new-book-input" placeholder="Book title (e.g. Session Notes, Lore)…" value="${escapeHtml(this.newBookName)}" />
        <div class="sb-field-row">
          <select class="sb-select sb-new-book-scope" aria-label="New book scope">
            <option value="global"${this.newBookScope === "global" ? " selected" : ""}>Global (always available)</option>
            <option value="character"${this.newBookScope === "character" ? " selected" : ""}${!activeCtx.characterId ? " disabled" : ""}>Character-specific${activeCtx.characterId ? "" : " (open a character chat)"}</option>
            <option value="chat"${this.newBookScope === "chat" ? " selected" : ""}${!activeCtx.chatId ? " disabled" : ""}>Chat-specific${activeCtx.chatId ? "" : " (open a chat)"}</option>
          </select>
          <button type="button" class="sb-btn sb-btn-primary" data-drawer-action="create-book">+ Create</button>
        </div>
      </div>

      <div class="sb-filter-pills">
        ${filters
          .map(
            (f) =>
              `<button type="button" class="sb-btn${this.scopeFilter === f.id ? " is-active" : ""}" data-scope-filter="${f.id}">${f.label}</button>`,
          )
          .join("")}
      </div>

      <div class="sb-book-cards">
        ${
          cardsHtml ||
          `<div class="sb-empty">No books match <strong>${escapeHtml(this.scopeFilter)}</strong>. Create one above or switch filters.</div>`
        }
      </div>
    `;
  }

  private renderSettingsHtml(): string {
    const s = this.opts.store.getState().settings;
    return `
      <div class="sb-settings-section">
        <div class="sb-field">
          <label class="sb-label">Glass Opacity (${Math.round(s.glassOpacity * 100)}%)</label>
          <input type="range" min="0.2" max="0.98" step="0.02" data-global-setting="glassOpacity" value="${s.glassOpacity}" />
        </div>

        <div class="sb-field">
          <label class="sb-label">Font Scale (${Math.round(s.fontScale * 100)}%)</label>
          <input type="range" min="0.75" max="1.35" step="0.05" data-global-setting="fontScale" value="${s.fontScale}" />
        </div>

        <div class="sb-field-row">
          <div class="sb-field" style="flex:1;">
            <label class="sb-label">Page Animation</label>
            <select class="sb-select" data-global-setting="pageAnimation">
              <option value="flip"${s.pageAnimation === "flip" ? " selected" : ""}>Flip</option>
              <option value="fade"${s.pageAnimation === "fade" ? " selected" : ""}>Fade</option>
              <option value="slide"${s.pageAnimation === "slide" ? " selected" : ""}>Slide</option>
              <option value="none"${s.pageAnimation === "none" ? " selected" : ""}>None</option>
            </select>
          </div>
          <div class="sb-field" style="flex:1;">
            <label class="sb-label">Speed (${s.pageAnimationSpeedMs}ms)</label>
            <input type="range" min="80" max="600" step="20" data-global-setting="pageAnimationSpeedMs" value="${s.pageAnimationSpeedMs}" />
          </div>
        </div>

        <div class="sb-field-row">
          <label class="sb-label">Auto-Paginate Char Limit</label>
          <input type="number" class="sb-input" style="width:100px;" min="600" max="12000" step="200" data-global-setting="paginateCharLimit" value="${s.paginateCharLimit}" />
        </div>

        <label class="sb-field-row" style="cursor:pointer;">
          <span class="sb-label">Double-click page to edit</span>
          <input type="checkbox" data-global-setting="doubleClickToEdit"${s.doubleClickToEdit ? " checked" : ""} />
        </label>

        <label class="sb-field-row" style="cursor:pointer;">
          <span class="sb-label">Snap floating books to screen edges</span>
          <input type="checkbox" data-global-setting="snapToEdge"${s.snapToEdge ? " checked" : ""} />
        </label>

        <div class="sb-field">
          <label class="sb-label">iOS PWA Touch Scroll Policy</label>
          <select class="sb-select" data-global-setting="touchScrollMode">
            <option value="guarded"${s.touchScrollMode === "guarded" ? " selected" : ""}>Guarded (Lumiverse default)</option>
            <option value="native"${s.touchScrollMode === "native" ? " selected" : ""}>Native (unrestricted inside widget)</option>
          </select>
        </div>
      </div>

      <div class="sb-settings-section">
        <div class="sb-field-row">
          <strong style="font-size:13px;">Floating Launcher Widget</strong>
          <div style="width:40px;height:40px;flex-shrink:0;opacity:${s.launcherOpacity};">
            <div class="sb-launcher${s.launcherIconUrl ? " is-custom-icon" : ""}${s.launcherDecorUrl ? " is-decorated" : ""}" style="border-radius:${s.launcherRadius}%;pointer-events:none;">
              ${
                s.launcherIconUrl
                  ? `<img class="sb-launcher-media" src="${escapeHtml(s.launcherIconUrl)}" alt="" />`
                  : renderIconSvg(s.launcherIcon, 20)
              }
              ${
                s.launcherDecorUrl
                  ? `<img class="sb-launcher-decor" src="${escapeHtml(s.launcherDecorUrl)}" alt="" />`
                  : ""
              }
            </div>
          </div>
        </div>

        <label class="sb-field-row" style="cursor:pointer;">
          <span class="sb-label">Show floating Spell Book launcher button</span>
          <input type="checkbox" data-global-setting="showFloatingLauncher"${s.showFloatingLauncher ? " checked" : ""} />
        </label>

        <div class="sb-field-row">
          <div class="sb-field" style="flex:1;">
            <label class="sb-label">Size (${s.launcherSize}px)</label>
            <input type="range" min="36" max="80" step="2" data-global-setting="launcherSize" value="${s.launcherSize}" />
          </div>
          <div class="sb-field" style="flex:1;">
            <label class="sb-label">Roundness (${s.launcherRadius}%)</label>
            <input type="range" min="0" max="50" step="2" data-global-setting="launcherRadius" value="${s.launcherRadius}" />
          </div>
        </div>

        <div class="sb-field">
          <label class="sb-label">Launcher Opacity (${Math.round(s.launcherOpacity * 100)}%)</label>
          <input type="range" min="0.25" max="1" step="0.05" data-global-setting="launcherOpacity" value="${s.launcherOpacity}" />
        </div>

        <div class="sb-field">
          <label class="sb-label">Built-in Icon</label>
          <div class="sb-icon-grid">
            ${SPELL_ICON_IDS.map(
              (id) =>
                `<button type="button" class="sb-btn sb-btn-icon${!s.launcherIconUrl && s.launcherIcon === id ? " is-active" : ""}" data-launcher-icon="${id}" title="${SPELL_ICON_LABELS[id]}">${renderIconSvg(id, 15)}</button>`,
            ).join("")}
          </div>
        </div>

        <div class="sb-field">
          <label class="sb-label">Custom Widget Icon (Image, GIF, or Video)</label>
          <div class="sb-field-row">
            <input type="url" class="sb-input" data-global-setting="launcherIconUrl" placeholder="https://… or upload" value="${escapeHtml(s.launcherIconUrl ?? "")}" />
            <label class="sb-btn" style="cursor:pointer;">Upload<input type="file" accept="image/*,video/webm,video/mp4" class="sb-launcher-icon-file" style="display:none;" /></label>
            ${s.launcherIconUrl ? `<button type="button" class="sb-btn sb-btn-danger" data-drawer-action="clear-launcher-icon">Clear</button>` : ""}
          </div>
        </div>

        <div class="sb-field">
          <label class="sb-label">Icon Decoration Frame (Optional overlay)</label>
          <div class="sb-field-row">
            <input type="url" class="sb-input" data-global-setting="launcherDecorUrl" placeholder="https://… or upload" value="${escapeHtml(s.launcherDecorUrl ?? "")}" />
            <label class="sb-btn" style="cursor:pointer;">Upload<input type="file" accept="image/*,video/webm,video/mp4" class="sb-launcher-decor-file" style="display:none;" /></label>
            ${s.launcherDecorUrl ? `<button type="button" class="sb-btn sb-btn-danger" data-drawer-action="clear-launcher-decor">Clear</button>` : ""}
          </div>
        </div>
      </div>

      <div class="sb-settings-section">
        <div class="sb-label">Backup & Restore</div>
        <div class="sb-book-card-actions">
          <button type="button" class="sb-btn" data-drawer-action="export-json">Export JSON</button>
          <label class="sb-btn" style="cursor:pointer;">Import JSON<input type="file" accept="application/json" class="sb-import-file" style="display:none;" /></label>
          <button type="button" class="sb-btn sb-btn-danger" data-drawer-action="reset-all">Reset Defaults</button>
        </div>
        <p class="sb-hint">
          Lumiverse Desktop pop-out windows automatically sync every edit in real time via the backend worker.
        </p>
      </div>
    `;
  }

  private openInlineBook(bookId: string): void {
    this.inlineBookId = bookId;
    this.inlineView?.destroy();
    const { root, store } = this.opts;
    root.replaceChildren();
    const host = document.createElement("div");
    host.style.height = "100%";
    host.style.padding = "8px";
    root.appendChild(host);

    this.inlineView = new SpellBookView({
      container: host,
      store,
      bookId,
      mode: "inline",
      onClose: () => this.closeInlineBook(),
      onSelectBook: (nextId) => {
        this.inlineBookId = nextId;
        this.inlineView?.setBookId(nextId);
      },
    });
  }

  private closeInlineBook(): void {
    this.inlineBookId = null;
    this.inlineView?.destroy();
    this.inlineView = null;
    this.render();
  }

  private bindEvents(): void {
    const { root, store } = this.opts;

    root.querySelectorAll<HTMLElement>("[data-drawer-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        this.activeTab = btn.dataset.drawerTab === "settings" ? "settings" : "library";
        this.render();
      });
    });

    root.querySelectorAll<HTMLElement>("[data-scope-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        this.scopeFilter = (btn.dataset.scopeFilter as ScopeFilter) ?? "in-scope";
        this.render();
      });
    });

    const newNameInput = root.querySelector<HTMLInputElement>(".sb-new-book-input");
    newNameInput?.addEventListener("input", () => {
      this.newBookName = newNameInput.value;
    });

    const newScopeSelect = root.querySelector<HTMLSelectElement>(".sb-new-book-scope");
    newScopeSelect?.addEventListener("change", () => {
      this.newBookScope = (newScopeSelect.value as BookScope) ?? "global";
    });

    root.querySelectorAll<HTMLElement>("[data-drawer-action]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const action = btn.dataset.drawerAction;
        if (action === "dismiss-notice") {
          this.statusNotice = null;
          this.render();
        } else if (action === "create-book") {
          const created = store.createBook({
            name: this.newBookName.trim() || "New Spell Book",
            scope: this.newBookScope,
            openImmediately: this.opts.canFloatWidgets(),
          });
          this.newBookName = "";
          this.statusNotice = `Created "${created.name}" (${getScopeLabel(created.scope)}).`;
          this.render();
        } else if (action === "export-json") {
          const json = store.exportStateJson();
          const blob = new Blob([json], { type: "application/json" });
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = "lumiverse-spell-book-backup.json";
          a.click();
          URL.revokeObjectURL(url);
          this.statusNotice = "Exported Spell Book backup JSON.";
          this.render();
        } else if (action === "reset-all") {
          store.resetToDefault();
          this.statusNotice = "Reset Spell Book to default starter tome.";
          this.render();
        } else if (action === "clear-launcher-icon") {
          store.updateSettings({ launcherIconUrl: null, launcherIconMime: null });
          this.render();
        } else if (action === "clear-launcher-decor") {
          store.updateSettings({ launcherDecorUrl: null, launcherDecorMime: null });
          this.render();
        }
      });
    });

    root.querySelectorAll<HTMLElement>("[data-launcher-icon]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const iconId = btn.dataset.launcherIcon as SpellIconId;
        store.updateSettings({ launcherIcon: iconId, launcherIconUrl: null, launcherIconMime: null });
        this.render();
      });
    });

    const launcherIconFile = root.querySelector<HTMLInputElement>(".sb-launcher-icon-file");
    launcherIconFile?.addEventListener("change", async () => {
      const file = launcherIconFile.files?.[0];
      if (!file) return;
      try {
        const media = await readMediaAsDataUrl(file);
        store.updateSettings({ launcherIconUrl: media.url, launcherIconMime: media.mime });
        this.render();
      } catch {
        this.statusNotice = "Could not load launcher icon file.";
        this.render();
      }
    });

    const launcherDecorFile = root.querySelector<HTMLInputElement>(".sb-launcher-decor-file");
    launcherDecorFile?.addEventListener("change", async () => {
      const file = launcherDecorFile.files?.[0];
      if (!file) return;
      try {
        const media = await readMediaAsDataUrl(file);
        store.updateSettings({ launcherDecorUrl: media.url, launcherDecorMime: media.mime });
        this.render();
      } catch {
        this.statusNotice = "Could not load decoration file.";
        this.render();
      }
    });

    const importFile = root.querySelector<HTMLInputElement>(".sb-import-file");
    importFile?.addEventListener("change", async () => {
      const file = importFile.files?.[0];
      if (!file) return;
      const text = await file.text();
      const result = store.importStateJson(text);
      this.statusNotice = result.ok ? "Imported Spell Book backup." : (result.error ?? "Import failed.");
      this.render();
    });

    root.querySelectorAll<HTMLElement>("[data-book-action]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const action = btn.dataset.bookAction;
        const bookId = btn.dataset.bookId;
        if (!bookId) return;
        const book = store.getBook(bookId);
        if (!book) return;

        if (action === "toggle-float") {
          const nextOpen = !(book.windowState.isOpen && isBookInScope(book, store.getActiveContext()));
          const res = store.setBookOpen(bookId, nextOpen);
          if (!res.ok && res.reason) {
            this.statusNotice = res.reason;
            this.render();
          }
        } else if (action === "open-inline") {
          this.openInlineBook(bookId);
        } else if (action === "duplicate") {
          store.duplicateBook(bookId);
        } else if (action === "delete") {
          store.deleteBook(bookId);
        }
      });
    });

    root.querySelectorAll<HTMLInputElement | HTMLSelectElement>("[data-global-setting]").forEach((el) => {
      const key = el.dataset.globalSetting;
      if (!key) return;
      const eventName = el.type === "range" ? "input" : "change";
      el.addEventListener(eventName, () => {
        if (key === "glassOpacity") store.updateSettings({ glassOpacity: Number(el.value) });
        if (key === "fontScale") store.updateSettings({ fontScale: Number(el.value) });
        if (key === "pageAnimation") store.updateSettings({ pageAnimation: el.value as PageAnimationStyle });
        if (key === "pageAnimationSpeedMs") store.updateSettings({ pageAnimationSpeedMs: Number(el.value) });
        if (key === "paginateCharLimit") store.updateSettings({ paginateCharLimit: Number(el.value) });
        if (key === "doubleClickToEdit" && el instanceof HTMLInputElement) {
          store.updateSettings({ doubleClickToEdit: el.checked });
        }
        if (key === "showFloatingLauncher" && el instanceof HTMLInputElement) {
          store.updateSettings({ showFloatingLauncher: el.checked });
        }
        if (key === "launcherSize") store.updateSettings({ launcherSize: Number(el.value) });
        if (key === "launcherRadius") store.updateSettings({ launcherRadius: Number(el.value) });
        if (key === "launcherOpacity") store.updateSettings({ launcherOpacity: Number(el.value) });
        if (key === "launcherIconUrl") {
          store.updateSettings({ launcherIconUrl: el.value.trim() || null, launcherIconMime: null });
        }
        if (key === "launcherDecorUrl") {
          store.updateSettings({ launcherDecorUrl: el.value.trim() || null, launcherDecorMime: null });
        }
        if (key === "snapToEdge" && el instanceof HTMLInputElement) {
          store.updateSettings({ snapToEdge: el.checked });
        }
        if (key === "touchScrollMode") {
          store.updateSettings({ touchScrollMode: el.value as TouchScrollPreference });
        }
      });
    });
  }
}
