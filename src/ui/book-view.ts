import { SPELL_ICON_IDS, SPELL_ICON_LABELS, renderIconSvg } from "../shared/icons.js";
import { renderMarkdown, toggleMarkdownTaskAt } from "../shared/markdown.js";
import { getScopeLabel, isBookInScope, shortId } from "../shared/scope.js";
import type { BookScope, SpellBook, SpellEntry, SpellIconId } from "../shared/types.js";
import type { SpellBookStore } from "./store.js";

export type BookViewMode = "float" | "inline" | "popout";

export interface BookViewOptions {
  container: HTMLElement;
  store: SpellBookStore;
  bookId: string;
  mode: BookViewMode;
  onClose?: () => void;
  onSelectBook?: (nextBookId: string) => void;
  onResize?: (width: number, height: number) => void;
  onToggleFullscreen?: () => void;
  isFullscreen?: () => boolean;
}

function escapeAttr(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

async function optimizeImageFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Failed to read image file."));
    reader.onload = () => {
      const dataUrl = typeof reader.result === "string" ? reader.result : "";
      if (!dataUrl) {
        reject(new Error("Empty image data."));
        return;
      }
      if (typeof Image === "undefined" || typeof document === "undefined") {
        resolve(dataUrl);
        return;
      }
      const img = new Image();
      img.onload = () => {
        try {
          const maxDim = 960;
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
            resolve(dataUrl);
            return;
          }
          ctx2d.drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL("image/webp", 0.72));
        } catch {
          resolve(dataUrl);
        }
      };
      img.onerror = () => resolve(dataUrl);
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  });
}

export class SpellBookView {
  private bookId: string;
  private isEditing = false;
  private showBookSettings = false;
  private entrySearch = "";
  private draggedEntryId: string | null = null;
  private lastAnimatedKey = "";
  private unsubStore: (() => void) | null = null;
  private activeResizeCleanup: (() => void) | null = null;
  private destroyed = false;

  constructor(private readonly opts: BookViewOptions) {
    this.bookId = opts.bookId;
    this.unsubStore = opts.store.subscribe(() => {
      if (!this.destroyed) {
        this.render();
      }
    });
    this.render();
  }

  setBookId(bookId: string): void {
    if (this.bookId === bookId) return;
    this.bookId = bookId;
    this.isEditing = false;
    this.showBookSettings = false;
    this.entrySearch = "";
    this.render();
  }

  destroy(): void {
    this.destroyed = true;
    this.activeResizeCleanup?.();
    this.activeResizeCleanup = null;
    this.unsubStore?.();
    this.unsubStore = null;
    this.opts.container.replaceChildren();
  }

  private getBook(): SpellBook | undefined {
    return this.opts.store.getBook(this.bookId);
  }

  private getActiveEntry(book: SpellBook): SpellEntry | undefined {
    const id = book.windowState.activeEntryId;
    return book.entries.find((e) => e.id === id) ?? book.entries[0];
  }

  private render(): void {
    if (this.destroyed) return;
    const { container, store, mode } = this.opts;

    // Avoid tearing down DOM while user is actively typing in our editor or settings inputs
    const activeEl = typeof document !== "undefined" ? document.activeElement : null;
    if (
      activeEl &&
      container.contains(activeEl) &&
      (activeEl.classList.contains("sb-editor-textarea") ||
        activeEl.classList.contains("sb-entry-title-input") ||
        activeEl.classList.contains("sb-search-input") ||
        activeEl.closest(".sb-book-settings"))
    ) {
      return;
    }

    const book = this.getBook();
    const state = store.getState();
    const activeCtx = store.getActiveContext();

    if (!book) {
      container.innerHTML = `<div class="sb-root sb-mode-${mode}"><div class="sb-empty">This Spell Book is no longer available.</div></div>`;
      return;
    }

    const entry = this.getActiveEntry(book);
    const pageCount = entry?.pages.length ?? 0;
    const pageIndex = Math.min(book.windowState.activePageIndex, Math.max(0, pageCount - 1));
    const currentPage = entry?.pages[pageIndex];
    const animKey = `${book.id}:${entry?.id ?? "none"}:${pageIndex}`;
    const shouldAnimate =
      !this.isEditing &&
      this.lastAnimatedKey !== "" &&
      this.lastAnimatedKey !== animKey &&
      state.settings.pageAnimation !== "none";
    this.lastAnimatedKey = animKey;

    const animClass = shouldAnimate ? `sb-anim-${state.settings.pageAnimation}` : "";

    const rootStyleParts = [
      `--sb-glass-opacity: ${state.settings.glassOpacity}`,
      `--sb-font-scale: ${state.settings.fontScale}`,
      `--sb-anim-ms: ${state.settings.pageAnimationSpeedMs}ms`,
    ];
    if (book.accentColor) {
      rootStyleParts.push(`--sb-accent: ${escapeAttr(book.accentColor)}`);
    }

    const bgStyle = book.backgroundUrl
      ? `background-image: url('${escapeAttr(book.backgroundUrl)}'); filter: blur(${book.backgroundBlur}px); opacity: ${book.backgroundOpacity};`
      : "display: none;";

    const visibleBooks =
      mode === "inline"
        ? state.books
        : state.books.filter((b) => isBookInScope(b, activeCtx) || b.id === book.id);

    const bookOptionsHtml = visibleBooks
      .map(
        (b) =>
          `<option value="${escapeAttr(b.id)}"${b.id === book.id ? " selected" : ""}>${escapeAttr(b.name)} (${getScopeLabel(b.scope)})</option>`,
      )
      .join("");

    const filteredEntries = this.entrySearch.trim()
      ? book.entries.filter((e) =>
          e.title.toLowerCase().includes(this.entrySearch.trim().toLowerCase()),
        )
      : book.entries;

    const entriesHtml = filteredEntries
      .map((item) => {
        const isActive = item.id === entry?.id;
        return `
          <div class="sb-entry-item${isActive ? " is-active" : ""}" data-entry-id="${escapeAttr(item.id)}" draggable="true" role="button" tabindex="0">
            ${renderIconSvg(item.icon, 14)}
            <span class="sb-entry-title">${escapeAttr(item.title)}</span>
            ${item.pages.length > 1 ? `<span class="sb-entry-pages-pill">${item.pages.length}p</span>` : ""}
          </div>
        `;
      })
      .join("");

    const otherBooks = state.books.filter((b) => b.id !== book.id);
    const moveSelectHtml =
      otherBooks.length > 0 && entry
        ? `<select class="sb-select sb-move-entry-select" style="width:auto;max-width:130px;padding:3px 6px;font-size:11.5px;" title="Move entry to another book">
            <option value="">Move to…</option>
            ${otherBooks.map((b) => `<option value="${escapeAttr(b.id)}">${escapeAttr(b.name)}</option>`).join("")}
          </select>`
        : "";

    const stageContentHtml = !entry
      ? `<div class="sb-empty">No entries yet. Click <strong>+ Note</strong> to start writing.</div>`
      : this.isEditing
        ? `
          <div class="sb-editor-wrap">
            <div class="sb-editor-toolbar">
              <button type="button" class="sb-btn" data-md-insert="# " title="Heading">H1</button>
              <button type="button" class="sb-btn" data-md-wrap="**" title="Bold"><strong>B</strong></button>
              <button type="button" class="sb-btn" data-md-wrap="*" title="Italic"><em>I</em></button>
              <button type="button" class="sb-btn" data-md-insert="- " title="Bullet list">• List</button>
              <button type="button" class="sb-btn" data-md-insert="- [ ] " title="Checklist">☑ Task</button>
              <button type="button" class="sb-btn" data-md-insert="> " title="Quote">❝</button>
              <button type="button" class="sb-btn" data-md-wrap="\`" title="Inline code">&lt;/&gt;</button>
            </div>
            <textarea class="sb-textarea sb-editor-textarea" placeholder="Write in Markdown...">${escapeAttr(currentPage?.content ?? "")}</textarea>
          </div>
        `
        : `<div class="sb-page-surface sb-markdown ${animClass}">${renderMarkdown(currentPage?.content ?? "")}</div>`;

    const fsActive = this.opts.isFullscreen?.() ?? false;

    container.innerHTML = `
      <div class="sb-root sb-mode-${mode}" style="${rootStyleParts.join("; ")}">
        <div class="sb-bg-layer" style="${bgStyle}"></div>
        <div class="sb-chrome">
          <div class="sb-header">
            <div class="sb-header-left">
              <button type="button" class="sb-btn sb-btn-icon" data-action="toggle-sidebar" title="Toggle entries sidebar" aria-label="Toggle sidebar">
                ☰
              </button>
              <div class="sb-book-title-wrap">
                ${renderIconSvg(book.icon, 16)}
                <select class="sb-book-select" aria-label="Switch Spell Book">${bookOptionsHtml}</select>
                <span class="sb-scope-badge" data-scope="${book.scope}">${getScopeLabel(book.scope)}</span>
              </div>
            </div>
            <div class="sb-header-actions">
              ${
                mode === "float"
                  ? `<button type="button" class="sb-btn sb-btn-icon${book.windowState.locked ? " is-active" : ""}" data-action="toggle-lock" title="${book.windowState.locked ? "Unlock window size" : "Lock window size"}" aria-label="Toggle lock">${book.windowState.locked ? "🔒" : "🔓"}</button>`
                  : ""
              }
              ${
                mode === "float" && this.opts.onToggleFullscreen
                  ? `<button type="button" class="sb-btn sb-btn-icon${fsActive ? " is-active" : ""}" data-action="toggle-fullscreen" title="Toggle fullscreen" aria-label="Toggle fullscreen">⛶</button>`
                  : ""
              }
              <button type="button" class="sb-btn sb-btn-icon${this.showBookSettings ? " is-active" : ""}" data-action="toggle-book-settings" title="Book settings & scope" aria-label="Book settings">⚙</button>
              ${
                this.opts.onClose
                  ? `<button type="button" class="sb-btn sb-btn-icon" data-action="close-book" title="${mode === "inline" ? "Back to library" : "Close floating window"}" aria-label="Close">✕</button>`
                  : ""
              }
            </div>
          </div>

          <div class="sb-body">
            <aside class="sb-sidebar${book.windowState.sidebarCollapsed ? " is-collapsed" : ""}">
              <div class="sb-sidebar-top">
                <input type="search" class="sb-input sb-search-input" placeholder="Search…" value="${escapeAttr(this.entrySearch)}" aria-label="Search entries" />
                <button type="button" class="sb-btn sb-btn-primary" data-action="new-entry" title="New entry">+</button>
              </div>
              <div class="sb-entry-list">
                ${entriesHtml || `<div class="sb-hint" style="padding:10px;text-align:center;">No matching notes</div>`}
              </div>
            </aside>

            <section class="sb-stage">
              ${
                entry
                  ? `
                <div class="sb-entry-bar">
                  <div class="sb-entry-bar-left">
                    ${renderIconSvg(entry.icon, 15)}
                    <input type="text" class="sb-entry-title-input" value="${escapeAttr(entry.title)}" aria-label="Entry title" />
                  </div>
                  <div class="sb-footer-group">
                    ${moveSelectHtml}
                    <button type="button" class="sb-btn${this.isEditing ? " sb-btn-primary" : ""}" data-action="toggle-edit">${this.isEditing ? "Done" : "Edit"}</button>
                    <button type="button" class="sb-btn sb-btn-icon sb-btn-danger" data-action="delete-entry" title="Delete entry" aria-label="Delete entry">🗑</button>
                  </div>
                </div>
              `
                  : ""
              }

              <div class="sb-page-viewport">
                ${stageContentHtml}
              </div>

              <footer class="sb-footer">
                <div class="sb-footer-group">
                  <button type="button" class="sb-btn" data-action="prev-page" ${pageIndex <= 0 ? "disabled" : ""}>← Prev</button>
                  <span class="sb-page-indicator">${pageCount > 0 ? `${pageIndex + 1} / ${pageCount}` : "0 / 0"}</span>
                  <button type="button" class="sb-btn" data-action="next-page" ${pageIndex >= pageCount - 1 ? "disabled" : ""}>Next →</button>
                </div>
                <div class="sb-footer-group">
                  ${
                    entry
                      ? `
                    <button type="button" class="sb-btn" data-action="add-page" title="Add a blank page">+ Page</button>
                    <button type="button" class="sb-btn" data-action="auto-paginate" title="Redistribute text into pages">Auto-Split</button>
                    <button type="button" class="sb-btn sb-btn-danger" data-action="delete-page" ${pageCount <= 1 ? "disabled" : ""} title="Delete current page">− Page</button>
                  `
                      : ""
                  }
                </div>
              </footer>
            </section>
          </div>

          ${this.showBookSettings ? this.renderBookSettingsHtml(book) : ""}
        </div>
        ${mode === "float" && !book.windowState.locked && !fsActive ? `<div class="sb-resize-handle" title="Drag to resize"></div>` : ""}
      </div>
    `;

    this.bindEvents(book, entry, pageIndex);
  }

  private renderBookSettingsHtml(book: SpellBook): string {
    const activeCtx = this.opts.store.getActiveContext();
    const iconsHtml = SPELL_ICON_IDS.map(
      (id) =>
        `<button type="button" class="sb-btn sb-btn-icon${book.icon === id ? " is-active" : ""}" data-book-icon="${id}" title="${SPELL_ICON_LABELS[id]}">${renderIconSvg(id, 15)}</button>`,
    ).join("");

    return `
      <div class="sb-book-settings" role="dialog" aria-label="Book settings">
        <div class="sb-field-row">
          <strong>Book Settings</strong>
          <button type="button" class="sb-btn" data-action="close-book-settings">Done</button>
        </div>

        <div class="sb-field">
          <label class="sb-label">Book Name</label>
          <input type="text" class="sb-input" data-setting="name" value="${escapeAttr(book.name)}" />
        </div>

        <div class="sb-field">
          <label class="sb-label">Scope</label>
          <div class="sb-filter-pills">
            <button type="button" class="sb-btn${book.scope === "global" ? " is-active" : ""}" data-bind-scope="global">Global</button>
            <button type="button" class="sb-btn${book.scope === "character" ? " is-active" : ""}" data-bind-scope="character" ${!activeCtx.characterId ? "disabled" : ""} title="${activeCtx.characterId ? `Bind to character ${activeCtx.characterId}` : "Open a character chat first"}">Active Character</button>
            <button type="button" class="sb-btn${book.scope === "chat" ? " is-active" : ""}" data-bind-scope="chat" ${!activeCtx.chatId ? "disabled" : ""} title="${activeCtx.chatId ? `Bind to chat ${activeCtx.chatId}` : "Open a chat first"}">Active Chat</button>
          </div>
          <span class="sb-hint">
            ${
              book.scope === "global"
                ? "Visible in every chat and on the home screen."
                : `Bound to ${book.scope} ID: ${escapeAttr(shortId(book.scopeTargetId))}. Auto-hides when switching away.`
            }
          </span>
        </div>

        ${
          book.scope !== "global"
            ? `
          <div class="sb-field">
            <label class="sb-label">Scope Label (optional friendly name)</label>
            <input type="text" class="sb-input" data-setting="scopeTargetLabel" placeholder="e.g. Campaign Arc 2" value="${escapeAttr(book.scopeTargetLabel ?? "")}" />
          </div>
        `
            : ""
        }

        <div class="sb-field">
          <label class="sb-label">Icon</label>
          <div class="sb-icon-grid">${iconsHtml}</div>
        </div>

        <div class="sb-field">
          <label class="sb-label">Background Image URL or Upload</label>
          <div class="sb-field-row">
            <input type="url" class="sb-input" data-setting="backgroundUrl" placeholder="https://… or upload an image" value="${escapeAttr(book.backgroundUrl ?? "")}" />
            <label class="sb-btn" style="cursor:pointer;">Upload<input type="file" accept="image/*" class="sb-bg-file-input" style="display:none;" /></label>
            ${book.backgroundUrl ? `<button type="button" class="sb-btn sb-btn-danger" data-action="clear-bg">Clear</button>` : ""}
          </div>
        </div>

        <div class="sb-field-row">
          <div class="sb-field" style="flex:1;">
            <label class="sb-label">Background Blur (${book.backgroundBlur}px)</label>
            <input type="range" min="0" max="20" step="1" data-setting="backgroundBlur" value="${book.backgroundBlur}" />
          </div>
          <div class="sb-field" style="flex:1;">
            <label class="sb-label">Background Opacity (${Math.round(book.backgroundOpacity * 100)}%)</label>
            <input type="range" min="0" max="1" step="0.05" data-setting="backgroundOpacity" value="${book.backgroundOpacity}" />
          </div>
        </div>

        <div class="sb-field-row">
          <div class="sb-field" style="flex:1;">
            <label class="sb-label">Accent Color</label>
            <div class="sb-field-row">
              <input type="color" data-setting="accentColor" value="${escapeAttr(book.accentColor ?? "#a78bfa")}" />
              ${book.accentColor ? `<button type="button" class="sb-btn" data-action="reset-accent">Use Theme</button>` : `<span class="sb-hint">Using Lumiverse theme</span>`}
            </div>
          </div>
          <div class="sb-field" style="flex:1;">
            <label class="sb-label">Shortcut (e.g. Alt+B)</label>
            <input type="text" class="sb-input" data-setting="shortcut" placeholder="Alt+Shift+S" value="${escapeAttr(book.shortcut ?? "")}" />
          </div>
        </div>
      </div>
    `;
  }

  private bindEvents(book: SpellBook, entry: SpellEntry | undefined, pageIndex: number): void {
    const { container, store } = this.opts;

    // Book switcher dropdown
    const bookSelect = container.querySelector<HTMLSelectElement>(".sb-book-select");
    bookSelect?.addEventListener("change", () => {
      const nextId = bookSelect.value;
      if (nextId && nextId !== book.id) {
        if (this.opts.onSelectBook) {
          this.opts.onSelectBook(nextId);
        } else {
          this.setBookId(nextId);
        }
      }
    });

    // Action buttons
    container.querySelectorAll<HTMLElement>("[data-action]").forEach((btn) => {
      btn.addEventListener("click", (ev) => {
        ev.stopPropagation();
        const action = btn.dataset.action;
        switch (action) {
          case "toggle-sidebar":
            store.updateWindowState(book.id, { sidebarCollapsed: !book.windowState.sidebarCollapsed }, true);
            break;
          case "toggle-lock":
            store.updateWindowState(book.id, { locked: !book.windowState.locked }, true);
            break;
          case "toggle-fullscreen":
            this.opts.onToggleFullscreen?.();
            this.render();
            break;
          case "toggle-book-settings":
            this.showBookSettings = !this.showBookSettings;
            this.render();
            break;
          case "close-book-settings":
            this.showBookSettings = false;
            this.render();
            break;
          case "close-book":
            this.opts.onClose?.();
            break;
          case "new-entry":
            this.isEditing = true;
            store.createEntry(book.id, "New Note");
            this.render();
            break;
          case "toggle-edit":
            this.isEditing = !this.isEditing;
            this.render();
            break;
          case "delete-entry":
            if (entry) {
              this.isEditing = false;
              store.deleteEntry(book.id, entry.id);
            }
            break;
          case "prev-page":
            if (pageIndex > 0) {
              store.updateWindowState(book.id, { activePageIndex: pageIndex - 1 }, true);
            }
            break;
          case "next-page":
            if (entry && pageIndex < entry.pages.length - 1) {
              store.updateWindowState(book.id, { activePageIndex: pageIndex + 1 }, true);
            }
            break;
          case "add-page":
            if (entry) {
              this.isEditing = true;
              store.addPage(book.id, entry.id);
            }
            break;
          case "delete-page":
            if (entry && entry.pages.length > 1) {
              store.deletePage(book.id, entry.id, pageIndex);
            }
            break;
          case "auto-paginate":
            if (entry) {
              store.autoPaginate(book.id, entry.id);
            }
            break;
          case "clear-bg":
            store.updateBook(book.id, { backgroundUrl: null });
            this.render();
            break;
          case "reset-accent":
            store.updateBook(book.id, { accentColor: null });
            this.render();
            break;
        }
      });
    });

    // Entry search
    const searchInput = container.querySelector<HTMLInputElement>(".sb-search-input");
    searchInput?.addEventListener("input", () => {
      this.entrySearch = searchInput.value;
      const caret = searchInput.selectionStart ?? this.entrySearch.length;
      // Temporarily blur so render updates the list, then restore focus
      searchInput.blur();
      this.render();
      const nextSearch = container.querySelector<HTMLInputElement>(".sb-search-input");
      if (nextSearch) {
        nextSearch.focus();
        nextSearch.setSelectionRange(caret, caret);
      }
    });

    // Entry selection & drag-and-drop reorder
    container.querySelectorAll<HTMLElement>(".sb-entry-item").forEach((el) => {
      const entryId = el.dataset.entryId;
      if (!entryId) return;

      const select = () => {
        this.isEditing = false;
        store.updateWindowState(book.id, { activeEntryId: entryId, activePageIndex: 0 }, true);
      };

      el.addEventListener("click", select);
      el.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          select();
        }
      });

      el.addEventListener("dragstart", (ev) => {
        this.draggedEntryId = entryId;
        ev.dataTransfer?.setData("text/plain", entryId);
      });
      el.addEventListener("dragover", (ev) => {
        ev.preventDefault();
        el.classList.add("is-drag-over");
      });
      el.addEventListener("dragleave", () => {
        el.classList.remove("is-drag-over");
      });
      el.addEventListener("drop", (ev) => {
        ev.preventDefault();
        el.classList.remove("is-drag-over");
        if (this.draggedEntryId && this.draggedEntryId !== entryId) {
          store.reorderEntry(book.id, this.draggedEntryId, entryId);
        }
        this.draggedEntryId = null;
      });
    });

    // Entry title rename
    const titleInput = container.querySelector<HTMLInputElement>(".sb-entry-title-input");
    titleInput?.addEventListener("change", () => {
      if (entry) {
        store.updateEntry(book.id, entry.id, { title: titleInput.value });
      }
    });

    // Move entry to another book
    const moveSelect = container.querySelector<HTMLSelectElement>(".sb-move-entry-select");
    moveSelect?.addEventListener("change", () => {
      if (entry && moveSelect.value) {
        this.isEditing = false;
        store.moveEntryToBook(book.id, entry.id, moveSelect.value);
      }
    });

    // Reading mode: double-click to edit & interactive checkboxes
    const pageSurface = container.querySelector<HTMLElement>(".sb-page-surface");
    if (pageSurface && entry) {
      if (store.getState().settings.doubleClickToEdit) {
        pageSurface.addEventListener("dblclick", () => {
          this.isEditing = true;
          this.render();
          container.querySelector<HTMLTextAreaElement>(".sb-editor-textarea")?.focus();
        });
      }

      pageSurface.querySelectorAll<HTMLInputElement>(".sb-task-checkbox").forEach((cb) => {
        cb.addEventListener("change", () => {
          const idx = Number(cb.dataset.taskIndex);
          const page = entry.pages[pageIndex];
          if (!Number.isNaN(idx) && page) {
            const updated = toggleMarkdownTaskAt(page.content, idx);
            store.setPageContent(book.id, entry.id, pageIndex, updated);
          }
        });
      });
    }

    // Editor textarea & formatting toolbar
    const textarea = container.querySelector<HTMLTextAreaElement>(".sb-editor-textarea");
    if (textarea && entry) {
      textarea.addEventListener("input", () => {
        store.setPageContent(book.id, entry.id, pageIndex, textarea.value);
      });

      container.querySelectorAll<HTMLElement>("[data-md-insert]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const prefix = btn.dataset.mdInsert ?? "";
          const start = textarea.selectionStart;
          const end = textarea.selectionEnd;
          const next = textarea.value.slice(0, start) + prefix + textarea.value.slice(end);
          textarea.value = next;
          textarea.focus();
          textarea.setSelectionRange(start + prefix.length, start + prefix.length);
          store.setPageContent(book.id, entry.id, pageIndex, next);
        });
      });

      container.querySelectorAll<HTMLElement>("[data-md-wrap]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const wrap = btn.dataset.mdWrap ?? "";
          const start = textarea.selectionStart;
          const end = textarea.selectionEnd;
          const selected = textarea.value.slice(start, end) || "text";
          const next =
            textarea.value.slice(0, start) + wrap + selected + wrap + textarea.value.slice(end);
          textarea.value = next;
          textarea.focus();
          textarea.setSelectionRange(start + wrap.length, start + wrap.length + selected.length);
          store.setPageContent(book.id, entry.id, pageIndex, next);
        });
      });
    }

    // Book settings overlay bindings
    if (this.showBookSettings) {
      this.bindBookSettingsEvents(book);
    }

    // Floating resize handle
    const resizeHandle = container.querySelector<HTMLElement>(".sb-resize-handle");
    if (resizeHandle && this.opts.onResize) {
      resizeHandle.addEventListener("pointerdown", (ev) => {
        ev.preventDefault();
        ev.stopPropagation();
        const startX = ev.clientX;
        const startY = ev.clientY;
        const startW = book.windowState.width;
        const startH = book.windowState.height;

        const onMove = (moveEv: PointerEvent) => {
          const nextW = Math.min(1400, Math.max(360, Math.round(startW + (moveEv.clientX - startX))));
          const nextH = Math.min(1100, Math.max(280, Math.round(startH + (moveEv.clientY - startY))));
          this.opts.onResize?.(nextW, nextH);
        };
        const onUp = (upEv: PointerEvent) => {
          cleanup();
          const finalW = Math.min(1400, Math.max(360, Math.round(startW + (upEv.clientX - startX))));
          const finalH = Math.min(1100, Math.max(280, Math.round(startH + (upEv.clientY - startY))));
          this.opts.onResize?.(finalW, finalH);
          store.updateWindowState(book.id, { width: finalW, height: finalH }, true);
        };
        const cleanup = () => {
          window.removeEventListener("pointermove", onMove);
          window.removeEventListener("pointerup", onUp);
          this.activeResizeCleanup = null;
        };
        this.activeResizeCleanup?.();
        this.activeResizeCleanup = cleanup;
        window.addEventListener("pointermove", onMove);
        window.addEventListener("pointerup", onUp);
      });
    }
  }

  private bindBookSettingsEvents(book: SpellBook): void {
    const { container, store } = this.opts;

    container.querySelectorAll<HTMLElement>("[data-bind-scope]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const scope = btn.dataset.bindScope as BookScope;
        if (store.bindBookScope(book.id, scope)) {
          this.render();
        }
      });
    });

    container.querySelectorAll<HTMLElement>("[data-book-icon]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const icon = btn.dataset.bookIcon as SpellIconId;
        store.updateBook(book.id, { icon });
        this.render();
      });
    });

    const nameInput = container.querySelector<HTMLInputElement>('[data-setting="name"]');
    nameInput?.addEventListener("change", () => {
      store.updateBook(book.id, { name: nameInput.value.trim() || "Spell Book" });
    });

    const labelInput = container.querySelector<HTMLInputElement>('[data-setting="scopeTargetLabel"]');
    labelInput?.addEventListener("change", () => {
      store.updateBook(book.id, { scopeTargetLabel: labelInput.value.trim() || null });
    });

    const bgUrlInput = container.querySelector<HTMLInputElement>('[data-setting="backgroundUrl"]');
    bgUrlInput?.addEventListener("change", () => {
      store.updateBook(book.id, { backgroundUrl: bgUrlInput.value.trim() || null });
    });

    const bgFileInput = container.querySelector<HTMLInputElement>(".sb-bg-file-input");
    bgFileInput?.addEventListener("change", async () => {
      const file = bgFileInput.files?.[0];
      if (!file) return;
      try {
        const optimized = await optimizeImageFile(file);
        store.updateBook(book.id, { backgroundUrl: optimized });
        this.render();
      } catch {
        // Ignore bad image
      }
    });

    const blurInput = container.querySelector<HTMLInputElement>('[data-setting="backgroundBlur"]');
    blurInput?.addEventListener("input", () => {
      store.updateBook(book.id, { backgroundBlur: Number(blurInput.value) });
    });

    const opInput = container.querySelector<HTMLInputElement>('[data-setting="backgroundOpacity"]');
    opInput?.addEventListener("input", () => {
      store.updateBook(book.id, { backgroundOpacity: Number(opInput.value) });
    });

    const accentInput = container.querySelector<HTMLInputElement>('[data-setting="accentColor"]');
    accentInput?.addEventListener("input", () => {
      store.updateBook(book.id, { accentColor: accentInput.value });
    });

    const shortcutInput = container.querySelector<HTMLInputElement>('[data-setting="shortcut"]');
    shortcutInput?.addEventListener("change", () => {
      store.updateBook(book.id, { shortcut: shortcutInput.value.trim() || null });
    });
  }
}
