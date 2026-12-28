// src/shared/icons.ts
var ICON_PATHS = {
  book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
  "wizard-hat": '<path d="M3 20h18"/><path d="M6 20 12 3l6 17"/><path d="M7.5 15.5c2.5 1 6.5 1 9 0"/><circle cx="12" cy="11" r="1"/>',
  scroll: '<path d="M8 21h12a2 2 0 0 0 2-2v-2H10v2a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v3h4"/><path d="M19 17V5a2 2 0 0 0-2-2H4"/>',
  sparkles: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"/><path d="M19 3v4M21 5h-4M5 17v4M7 19H3"/>',
  feather: '<path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"/><line x1="16" y1="8" x2="2" y2="22"/><line x1="17.5" y1="15" x2="9" y2="15"/>',
  flame: '<path d="M12 2c.5 3.5-2 5.5-2 8.5a4 4 0 0 0 8 0c0-3.5-3-6.5-6-8.5z"/><path d="M12 22a7 7 0 0 1-7-7c0-2.5 1.2-4.8 3-6.5"/>',
  moon: '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',
  compass: '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
  castle: '<path d="M4 21V9h3v3h2V9h6v3h2V9h3v12"/><path d="M4 9V5h2v2h2V5h2v4"/><path d="M14 9V5h2v2h2V5h2v4"/><path d="M10 21v-5a2 2 0 0 1 4 0v5"/>',
  sword: '<path d="M14.5 17.5 3 6V3h3l11.5 11.5"/><path d="M13 19l6-6"/><path d="M16 16l4 4"/><path d="M19 21l2-2"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  flask: '<path d="M9 3h6"/><path d="M10 3v6l-5.5 9.5A2 2 0 0 0 6.2 21h11.6a2 2 0 0 0 1.7-2.5L14 9V3"/><path d="M7.5 15h9"/>',
  star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
  heart: '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>',
  skull: '<circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><path d="M8 20v2h8v-2"/><path d="M12.5 17l-.5-1-.5 1h1z"/><path d="M16 20a2 2 0 0 0 1.56-3.25 8 8 0 1 0-11.12 0A2 2 0 0 0 8 20"/>',
  map: '<polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/>',
  key: '<path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/>',
  bookmark: '<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>'
};
var SPELL_ICON_IDS = Object.keys(ICON_PATHS);
var SPELL_ICON_LABELS = {
  book: "Book",
  "wizard-hat": "Wizard Hat",
  scroll: "Scroll",
  sparkles: "Sparkles",
  feather: "Feather",
  flame: "Flame",
  moon: "Moon",
  compass: "Compass",
  castle: "Castle",
  sword: "Sword",
  shield: "Shield",
  flask: "Potion",
  star: "Star",
  heart: "Heart",
  skull: "Skull",
  map: "Map",
  key: "Key",
  bookmark: "Bookmark"
};
function renderIconSvg(id, size = 16, className = "sb-icon") {
  const inner = ICON_PATHS[id] ?? ICON_PATHS.book;
  return `<svg class="${className}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
}
var DRAWER_ICON_SVG = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICON_PATHS.book}</svg>`;

// src/shared/scope.ts
function isBookInScope(book, active) {
  if (book.scope === "global")
    return true;
  if (book.scope === "character") {
    return Boolean(active.characterId && book.scopeTargetId === active.characterId);
  }
  if (book.scope === "chat") {
    return Boolean(active.chatId && book.scopeTargetId === active.chatId);
  }
  return false;
}
function filterBooksByScope(books, filter, active) {
  if (filter === "all")
    return books;
  if (filter === "in-scope")
    return books.filter((b) => isBookInScope(b, active));
  return books.filter((b) => b.scope === filter);
}
function getScopeLabel(scope) {
  switch (scope) {
    case "global":
      return "Global";
    case "character":
      return "Character";
    case "chat":
      return "Chat";
  }
}
function getBookScopeDescription(book, active) {
  if (book.scope === "global")
    return "Available everywhere";
  const inScope = isBookInScope(book, active);
  const label = book.scopeTargetLabel || shortId(book.scopeTargetId);
  if (book.scope === "character") {
    return inScope ? `Character · ${label} (active)` : `Character · ${label}`;
  }
  return inScope ? `Chat · ${label} (active)` : `Chat · ${label}`;
}
function shortId(id) {
  if (!id)
    return "Unbound";
  return id.length > 10 ? `${id.slice(0, 8)}…` : id;
}
function getVisibleFloatingBooks(books, active, maxFloating) {
  return books.filter((book) => book.windowState.isOpen && isBookInScope(book, active)).slice(0, maxFloating);
}

// src/shared/markdown.ts
function escapeHtml(text) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function sanitizeUrl(raw) {
  const trimmed = raw.trim();
  if (!trimmed)
    return null;
  if (/^(https?:|mailto:|data:image\/(png|jpeg|jpg|gif|webp);base64,)/i.test(trimmed)) {
    return trimmed.replace(/"/g, "%22");
  }
  return null;
}
function renderInline(raw) {
  const codeSpans = [];
  let text = raw.replace(/`([^`]+)`/g, (_m, code) => {
    const token = `\x00CODE${codeSpans.length}\x00`;
    codeSpans.push(`<code>${escapeHtml(code)}</code>`);
    return token;
  });
  text = escapeHtml(text);
  text = text.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (_m, alt, url) => {
    const safe = sanitizeUrl(url);
    if (!safe)
      return escapeHtml(alt);
    return `<img class="sb-md-img" src="${safe}" alt="${alt}" loading="lazy" />`;
  });
  text = text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_m, label, url) => {
    const safe = sanitizeUrl(url);
    if (!safe)
      return label;
    return `<a href="${safe}" target="_blank" rel="noopener noreferrer">${label}</a>`;
  });
  text = text.replace(/\*\*\*([^*]+)\*\*\*/g, "<strong><em>$1</em></strong>");
  text = text.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  text = text.replace(/__([^_]+)__/g, "<strong>$1</strong>");
  text = text.replace(/~~([^~]+)~~/g, "<del>$1</del>");
  text = text.replace(/(?<!\*)\*([^*]+)\*(?!\*)/g, "<em>$1</em>");
  text = text.replace(/(?<!_)_([^_]+)_(?!_)/g, "<em>$1</em>");
  text = text.replace(/\u0000CODE(\d+)\u0000/g, (_m, idx) => codeSpans[Number(idx)] ?? "");
  return text;
}
function renderMarkdown(markdown) {
  const lines = markdown.replace(/\r\n/g, `
`).split(`
`);
  const out = [];
  let i = 0;
  let taskIndex = 0;
  while (i < lines.length) {
    const line = lines[i] ?? "";
    const fenceMatch = line.match(/^```([\w-]*)\s*$/);
    if (fenceMatch) {
      const lang = fenceMatch[1] ? ` class="language-${escapeHtml(fenceMatch[1])}"` : "";
      const codeLines = [];
      i++;
      while (i < lines.length && !/^```\s*$/.test(lines[i] ?? "")) {
        codeLines.push(lines[i] ?? "");
        i++;
      }
      i++;
      out.push(`<pre class="sb-md-pre"><code${lang}>${escapeHtml(codeLines.join(`
`))}</code></pre>`);
      continue;
    }
    if (!line.trim()) {
      i++;
      continue;
    }
    const headingMatch = line.match(/^(#{1,6})\s+(.+)$/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      out.push(`<h${level}>${renderInline(headingMatch[2].trim())}</h${level}>`);
      i++;
      continue;
    }
    if (/^(-{3,}|\*{3,}|_{3,})\s*$/.test(line.trim())) {
      out.push("<hr />");
      i++;
      continue;
    }
    if (/^>\s?/.test(line)) {
      const quoteLines = [];
      while (i < lines.length && /^>\s?/.test(lines[i] ?? "")) {
        quoteLines.push((lines[i] ?? "").replace(/^>\s?/, ""));
        i++;
      }
      out.push(`<blockquote>${renderMarkdown(quoteLines.join(`
`))}</blockquote>`);
      continue;
    }
    if (line.includes("|") && i + 1 < lines.length && /^\s*\|?(\s*:?-{3,}:?\s*\|)+\s*:?-{3,}:?\s*\|?\s*$/.test(lines[i + 1] ?? "")) {
      const parseCells = (row) => row.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((c) => c.trim());
      const headers = parseCells(line);
      i += 2;
      const rows = [];
      while (i < lines.length && (lines[i] ?? "").includes("|") && (lines[i] ?? "").trim() !== "") {
        rows.push(parseCells(lines[i] ?? ""));
        i++;
      }
      const thead = `<thead><tr>${headers.map((h) => `<th>${renderInline(h)}</th>`).join("")}</tr></thead>`;
      const tbody = `<tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${renderInline(c)}</td>`).join("")}</tr>`).join("")}</tbody>`;
      out.push(`<div class="sb-md-table-wrap"><table>${thead}${tbody}</table></div>`);
      continue;
    }
    if (/^\s*[-*+]\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*[-*+]\s+/.test(lines[i] ?? "")) {
        const rawItem = (lines[i] ?? "").replace(/^\s*[-*+]\s+/, "");
        const taskMatch = rawItem.match(/^\[( |x|X)\]\s+(.*)$/);
        if (taskMatch) {
          const checked = taskMatch[1].toLowerCase() === "x";
          const currentTaskIdx = taskIndex++;
          items.push(`<li class="sb-task-item${checked ? " is-checked" : ""}"><label><input type="checkbox" class="sb-task-checkbox" data-task-index="${currentTaskIdx}"${checked ? " checked" : ""} /><span>${renderInline(taskMatch[2])}</span></label></li>`);
        } else {
          items.push(`<li>${renderInline(rawItem)}</li>`);
        }
        i++;
      }
      out.push(`<ul>${items.join("")}</ul>`);
      continue;
    }
    if (/^\s*\d+\.\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i] ?? "")) {
        const rawItem = (lines[i] ?? "").replace(/^\s*\d+\.\s+/, "");
        items.push(`<li>${renderInline(rawItem)}</li>`);
        i++;
      }
      out.push(`<ol>${items.join("")}</ol>`);
      continue;
    }
    const paraLines = [];
    while (i < lines.length && (lines[i] ?? "").trim() !== "" && !/^(#{1,6}\s|```|>\s?|\s*[-*+]\s+|\s*\d+\.\s+|(-{3,}|\*{3,}|_{3,})\s*$)/.test(lines[i] ?? "")) {
      paraLines.push(lines[i] ?? "");
      i++;
    }
    out.push(`<p>${paraLines.map((l) => renderInline(l)).join("<br />")}</p>`);
  }
  return out.join(`
`);
}
function toggleMarkdownTaskAt(markdown, targetIndex) {
  let seen = 0;
  return markdown.replace(/^(\s*[-*+]\s+\[)( |x|X)(\]\s+)/gm, (full, pre, mark, post) => {
    if (seen++ !== targetIndex)
      return full;
    const next = mark.toLowerCase() === "x" ? " " : "x";
    return `${pre}${next}${post}`;
  });
}

// src/ui/book-view.ts
function escapeAttr(text) {
  return text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
async function optimizeImageFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader;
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
      const img = new Image;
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

class SpellBookView {
  opts;
  bookId;
  isEditing = false;
  showBookSettings = false;
  entrySearch = "";
  draggedEntryId = null;
  lastAnimatedKey = "";
  unsubStore = null;
  activeResizeCleanup = null;
  destroyed = false;
  constructor(opts) {
    this.opts = opts;
    this.bookId = opts.bookId;
    this.unsubStore = opts.store.subscribe(() => {
      if (!this.destroyed) {
        this.render();
      }
    });
    this.render();
  }
  setBookId(bookId) {
    if (this.bookId === bookId)
      return;
    this.bookId = bookId;
    this.isEditing = false;
    this.showBookSettings = false;
    this.entrySearch = "";
    this.render();
  }
  destroy() {
    this.destroyed = true;
    this.activeResizeCleanup?.();
    this.activeResizeCleanup = null;
    this.unsubStore?.();
    this.unsubStore = null;
    this.opts.container.replaceChildren();
  }
  getBook() {
    return this.opts.store.getBook(this.bookId);
  }
  getActiveEntry(book) {
    const id = book.windowState.activeEntryId;
    return book.entries.find((e) => e.id === id) ?? book.entries[0];
  }
  render() {
    if (this.destroyed)
      return;
    const { container, store, mode } = this.opts;
    const activeEl = typeof document !== "undefined" ? document.activeElement : null;
    if (activeEl && container.contains(activeEl) && (activeEl.classList.contains("sb-editor-textarea") || activeEl.classList.contains("sb-entry-title-input") || activeEl.classList.contains("sb-search-input") || activeEl.closest(".sb-book-settings"))) {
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
    const shouldAnimate = !this.isEditing && this.lastAnimatedKey !== "" && this.lastAnimatedKey !== animKey && state.settings.pageAnimation !== "none";
    this.lastAnimatedKey = animKey;
    const animClass = shouldAnimate ? `sb-anim-${state.settings.pageAnimation}` : "";
    const rootStyleParts = [
      `--sb-glass-opacity: ${state.settings.glassOpacity}`,
      `--sb-font-scale: ${state.settings.fontScale}`,
      `--sb-anim-ms: ${state.settings.pageAnimationSpeedMs}ms`
    ];
    if (book.accentColor) {
      rootStyleParts.push(`--sb-accent: ${escapeAttr(book.accentColor)}`);
    }
    const bgStyle = book.backgroundUrl ? `background-image: url('${escapeAttr(book.backgroundUrl)}'); filter: blur(${book.backgroundBlur}px); opacity: ${book.backgroundOpacity};` : "display: none;";
    const visibleBooks = mode === "inline" ? state.books : state.books.filter((b) => isBookInScope(b, activeCtx) || b.id === book.id);
    const bookOptionsHtml = visibleBooks.map((b) => `<option value="${escapeAttr(b.id)}"${b.id === book.id ? " selected" : ""}>${escapeAttr(b.name)} (${getScopeLabel(b.scope)})</option>`).join("");
    const filteredEntries = this.entrySearch.trim() ? book.entries.filter((e) => e.title.toLowerCase().includes(this.entrySearch.trim().toLowerCase())) : book.entries;
    const entriesHtml = filteredEntries.map((item) => {
      const isActive = item.id === entry?.id;
      return `
          <div class="sb-entry-item${isActive ? " is-active" : ""}" data-entry-id="${escapeAttr(item.id)}" draggable="true" role="button" tabindex="0">
            ${renderIconSvg(item.icon, 14)}
            <span class="sb-entry-title">${escapeAttr(item.title)}</span>
            ${item.pages.length > 1 ? `<span class="sb-entry-pages-pill">${item.pages.length}p</span>` : ""}
          </div>
        `;
    }).join("");
    const otherBooks = state.books.filter((b) => b.id !== book.id);
    const moveSelectHtml = otherBooks.length > 0 && entry ? `<select class="sb-select sb-move-entry-select" style="width:auto;max-width:130px;padding:3px 6px;font-size:11.5px;" title="Move entry to another book">
            <option value="">Move to…</option>
            ${otherBooks.map((b) => `<option value="${escapeAttr(b.id)}">${escapeAttr(b.name)}</option>`).join("")}
          </select>` : "";
    const stageContentHtml = !entry ? `<div class="sb-empty">No entries yet. Click <strong>+ Note</strong> to start writing.</div>` : this.isEditing ? `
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
        ` : `<div class="sb-page-surface sb-markdown ${animClass}">${renderMarkdown(currentPage?.content ?? "")}</div>`;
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
              ${mode === "float" ? `<button type="button" class="sb-btn sb-btn-icon${book.windowState.locked ? " is-active" : ""}" data-action="toggle-lock" title="${book.windowState.locked ? "Unlock window size" : "Lock window size"}" aria-label="Toggle lock">${book.windowState.locked ? "\uD83D\uDD12" : "\uD83D\uDD13"}</button>` : ""}
              ${mode === "float" && this.opts.onToggleFullscreen ? `<button type="button" class="sb-btn sb-btn-icon${fsActive ? " is-active" : ""}" data-action="toggle-fullscreen" title="Toggle fullscreen" aria-label="Toggle fullscreen">⛶</button>` : ""}
              <button type="button" class="sb-btn sb-btn-icon${this.showBookSettings ? " is-active" : ""}" data-action="toggle-book-settings" title="Book settings & scope" aria-label="Book settings">⚙</button>
              ${this.opts.onClose ? `<button type="button" class="sb-btn sb-btn-icon" data-action="close-book" title="${mode === "inline" ? "Back to library" : "Close floating window"}" aria-label="Close">✕</button>` : ""}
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
              ${entry ? `
                <div class="sb-entry-bar">
                  <div class="sb-entry-bar-left">
                    ${renderIconSvg(entry.icon, 15)}
                    <input type="text" class="sb-entry-title-input" value="${escapeAttr(entry.title)}" aria-label="Entry title" />
                  </div>
                  <div class="sb-footer-group">
                    ${moveSelectHtml}
                    <button type="button" class="sb-btn${this.isEditing ? " sb-btn-primary" : ""}" data-action="toggle-edit">${this.isEditing ? "Done" : "Edit"}</button>
                    <button type="button" class="sb-btn sb-btn-icon sb-btn-danger" data-action="delete-entry" title="Delete entry" aria-label="Delete entry">\uD83D\uDDD1</button>
                  </div>
                </div>
              ` : ""}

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
                  ${entry ? `
                    <button type="button" class="sb-btn" data-action="add-page" title="Add a blank page">+ Page</button>
                    <button type="button" class="sb-btn" data-action="auto-paginate" title="Redistribute text into pages">Auto-Split</button>
                    <button type="button" class="sb-btn sb-btn-danger" data-action="delete-page" ${pageCount <= 1 ? "disabled" : ""} title="Delete current page">− Page</button>
                  ` : ""}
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
  renderBookSettingsHtml(book) {
    const activeCtx = this.opts.store.getActiveContext();
    const iconsHtml = SPELL_ICON_IDS.map((id) => `<button type="button" class="sb-btn sb-btn-icon${book.icon === id ? " is-active" : ""}" data-book-icon="${id}" title="${SPELL_ICON_LABELS[id]}">${renderIconSvg(id, 15)}</button>`).join("");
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
            ${book.scope === "global" ? "Visible in every chat and on the home screen." : `Bound to ${book.scope} ID: ${escapeAttr(shortId(book.scopeTargetId))}. Auto-hides when switching away.`}
          </span>
        </div>

        ${book.scope !== "global" ? `
          <div class="sb-field">
            <label class="sb-label">Scope Label (optional friendly name)</label>
            <input type="text" class="sb-input" data-setting="scopeTargetLabel" placeholder="e.g. Campaign Arc 2" value="${escapeAttr(book.scopeTargetLabel ?? "")}" />
          </div>
        ` : ""}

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
  bindEvents(book, entry, pageIndex) {
    const { container, store } = this.opts;
    const bookSelect = container.querySelector(".sb-book-select");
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
    container.querySelectorAll("[data-action]").forEach((btn) => {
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
    const searchInput = container.querySelector(".sb-search-input");
    searchInput?.addEventListener("input", () => {
      this.entrySearch = searchInput.value;
      const caret = searchInput.selectionStart ?? this.entrySearch.length;
      searchInput.blur();
      this.render();
      const nextSearch = container.querySelector(".sb-search-input");
      if (nextSearch) {
        nextSearch.focus();
        nextSearch.setSelectionRange(caret, caret);
      }
    });
    container.querySelectorAll(".sb-entry-item").forEach((el) => {
      const entryId = el.dataset.entryId;
      if (!entryId)
        return;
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
    const titleInput = container.querySelector(".sb-entry-title-input");
    titleInput?.addEventListener("change", () => {
      if (entry) {
        store.updateEntry(book.id, entry.id, { title: titleInput.value });
      }
    });
    const moveSelect = container.querySelector(".sb-move-entry-select");
    moveSelect?.addEventListener("change", () => {
      if (entry && moveSelect.value) {
        this.isEditing = false;
        store.moveEntryToBook(book.id, entry.id, moveSelect.value);
      }
    });
    const pageSurface = container.querySelector(".sb-page-surface");
    if (pageSurface && entry) {
      if (store.getState().settings.doubleClickToEdit) {
        pageSurface.addEventListener("dblclick", () => {
          this.isEditing = true;
          this.render();
          container.querySelector(".sb-editor-textarea")?.focus();
        });
      }
      pageSurface.querySelectorAll(".sb-task-checkbox").forEach((cb) => {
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
    const textarea = container.querySelector(".sb-editor-textarea");
    if (textarea && entry) {
      textarea.addEventListener("input", () => {
        store.setPageContent(book.id, entry.id, pageIndex, textarea.value);
      });
      container.querySelectorAll("[data-md-insert]").forEach((btn) => {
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
      container.querySelectorAll("[data-md-wrap]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const wrap = btn.dataset.mdWrap ?? "";
          const start = textarea.selectionStart;
          const end = textarea.selectionEnd;
          const selected = textarea.value.slice(start, end) || "text";
          const next = textarea.value.slice(0, start) + wrap + selected + wrap + textarea.value.slice(end);
          textarea.value = next;
          textarea.focus();
          textarea.setSelectionRange(start + wrap.length, start + wrap.length + selected.length);
          store.setPageContent(book.id, entry.id, pageIndex, next);
        });
      });
    }
    if (this.showBookSettings) {
      this.bindBookSettingsEvents(book);
    }
    const resizeHandle = container.querySelector(".sb-resize-handle");
    if (resizeHandle && this.opts.onResize) {
      resizeHandle.addEventListener("pointerdown", (ev) => {
        ev.preventDefault();
        ev.stopPropagation();
        const startX = ev.clientX;
        const startY = ev.clientY;
        const startW = book.windowState.width;
        const startH = book.windowState.height;
        const onMove = (moveEv) => {
          const nextW = Math.min(1400, Math.max(360, Math.round(startW + (moveEv.clientX - startX))));
          const nextH = Math.min(1100, Math.max(280, Math.round(startH + (moveEv.clientY - startY))));
          this.opts.onResize?.(nextW, nextH);
        };
        const onUp = (upEv) => {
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
  bindBookSettingsEvents(book) {
    const { container, store } = this.opts;
    container.querySelectorAll("[data-bind-scope]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const scope = btn.dataset.bindScope;
        if (store.bindBookScope(book.id, scope)) {
          this.render();
        }
      });
    });
    container.querySelectorAll("[data-book-icon]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const icon = btn.dataset.bookIcon;
        store.updateBook(book.id, { icon });
        this.render();
      });
    });
    const nameInput = container.querySelector('[data-setting="name"]');
    nameInput?.addEventListener("change", () => {
      store.updateBook(book.id, { name: nameInput.value.trim() || "Spell Book" });
    });
    const labelInput = container.querySelector('[data-setting="scopeTargetLabel"]');
    labelInput?.addEventListener("change", () => {
      store.updateBook(book.id, { scopeTargetLabel: labelInput.value.trim() || null });
    });
    const bgUrlInput = container.querySelector('[data-setting="backgroundUrl"]');
    bgUrlInput?.addEventListener("change", () => {
      store.updateBook(book.id, { backgroundUrl: bgUrlInput.value.trim() || null });
    });
    const bgFileInput = container.querySelector(".sb-bg-file-input");
    bgFileInput?.addEventListener("change", async () => {
      const file = bgFileInput.files?.[0];
      if (!file)
        return;
      try {
        const optimized = await optimizeImageFile(file);
        store.updateBook(book.id, { backgroundUrl: optimized });
        this.render();
      } catch {}
    });
    const blurInput = container.querySelector('[data-setting="backgroundBlur"]');
    blurInput?.addEventListener("input", () => {
      store.updateBook(book.id, { backgroundBlur: Number(blurInput.value) });
    });
    const opInput = container.querySelector('[data-setting="backgroundOpacity"]');
    opInput?.addEventListener("input", () => {
      store.updateBook(book.id, { backgroundOpacity: Number(opInput.value) });
    });
    const accentInput = container.querySelector('[data-setting="accentColor"]');
    accentInput?.addEventListener("input", () => {
      store.updateBook(book.id, { accentColor: accentInput.value });
    });
    const shortcutInput = container.querySelector('[data-setting="shortcut"]');
    shortcutInput?.addEventListener("change", () => {
      store.updateBook(book.id, { shortcut: shortcutInput.value.trim() || null });
    });
  }
}

// src/ui/drawer-view.ts
function readMediaAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader;
    reader.onerror = () => reject(new Error("Failed to read file."));
    reader.onload = () => {
      const dataUrl = typeof reader.result === "string" ? reader.result : "";
      if (!dataUrl) {
        reject(new Error("Empty file data."));
        return;
      }
      if (file.type === "image/gif" || file.type.startsWith("video/") || typeof Image === "undefined") {
        resolve({ url: dataUrl, mime: file.type || "image/png" });
        return;
      }
      const img = new Image;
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
function escapeHtml2(text) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

class SpellBookDrawerView {
  opts;
  activeTab = "library";
  scopeFilter = "in-scope";
  inlineBookId = null;
  inlineView = null;
  statusNotice = null;
  newBookName = "";
  newBookScope = "global";
  unsubStore = null;
  destroyed = false;
  constructor(opts) {
    this.opts = opts;
    this.unsubStore = opts.store.subscribe(() => {
      if (!this.destroyed) {
        this.render();
      }
    });
    this.render();
  }
  destroy() {
    this.destroyed = true;
    this.inlineView?.destroy();
    this.inlineView = null;
    this.unsubStore?.();
    this.unsubStore = null;
    this.opts.root.replaceChildren();
  }
  render() {
    if (this.destroyed)
      return;
    const { root, store } = this.opts;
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
    const contextSummary = activeCtx.chatId ? `Chat ${escapeHtml2(shortId(activeCtx.chatId))}${activeCtx.characterId ? ` · Char ${escapeHtml2(shortId(activeCtx.characterId))}` : ""}` : activeCtx.characterId ? `Character ${escapeHtml2(shortId(activeCtx.characterId))}` : "Home (Global scope active)";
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

        ${this.statusNotice ? `<div class="sb-context-bar" style="border-color:var(--sb-accent);color:var(--sb-text);">
                <span>${escapeHtml2(this.statusNotice)}</span>
                <button type="button" class="sb-btn sb-btn-icon" data-drawer-action="dismiss-notice">✕</button>
              </div>` : ""}

        <div class="sb-tabs" role="tablist">
          <button type="button" class="sb-tab-btn${this.activeTab === "library" ? " is-active" : ""}" data-drawer-tab="library" role="tab">Library (${state.books.length})</button>
          <button type="button" class="sb-tab-btn${this.activeTab === "settings" ? " is-active" : ""}" data-drawer-tab="settings" role="tab">Settings</button>
        </div>

        ${this.activeTab === "library" ? this.renderLibraryHtml(canFloat) : this.renderSettingsHtml()}
      </div>
    `;
    this.bindEvents();
  }
  renderLibraryHtml(canFloat) {
    const { store } = this.opts;
    const state = store.getState();
    const activeCtx = store.getActiveContext();
    if (!store.isLoaded()) {
      return `<div class="sb-empty">Loading your Spell Books…</div>`;
    }
    const filters = [
      { id: "in-scope", label: "In Scope" },
      { id: "all", label: "All" },
      { id: "global", label: "Global" },
      { id: "character", label: "Character" },
      { id: "chat", label: "Chat" }
    ];
    const filteredBooks = filterBooksByScope(state.books, this.scopeFilter, activeCtx);
    const cardsHtml = filteredBooks.map((book) => {
      const inScope = isBookInScope(book, activeCtx);
      const isFloatingNow = book.windowState.isOpen && inScope;
      const pageTotal = book.entries.reduce((sum, e) => sum + e.pages.length, 0);
      return `
          <div class="sb-book-card${inScope ? "" : " is-out-of-scope"}">
            <div class="sb-book-card-top">
              <div style="display:flex;align-items:center;gap:7px;min-width:0;">
                ${renderIconSvg(book.icon, 16)}
                <strong style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escapeHtml2(book.name)}</strong>
              </div>
              <span class="sb-scope-badge" data-scope="${book.scope}">${getScopeLabel(book.scope)}</span>
            </div>
            <div class="sb-book-card-meta">
              ${escapeHtml2(getBookScopeDescription(book, activeCtx))} · ${book.entries.length} ${book.entries.length === 1 ? "note" : "notes"} (${pageTotal}p)
            </div>
            <div class="sb-book-card-actions">
              ${canFloat ? `<button type="button" class="sb-btn${isFloatingNow ? " sb-btn-primary" : ""}" data-book-action="toggle-float" data-book-id="${escapeHtml2(book.id)}" ${!inScope && !book.windowState.isOpen ? "disabled" : ""} title="${inScope ? "Toggle floating window (supports Desktop pop-out)" : "Switch to this book's chat/character to float it"}">${isFloatingNow ? "Hide Float" : "Float"}</button>` : ""}
              <button type="button" class="sb-btn" data-book-action="open-inline" data-book-id="${escapeHtml2(book.id)}">Read Here</button>
              <button type="button" class="sb-btn" data-book-action="duplicate" data-book-id="${escapeHtml2(book.id)}">Duplicate</button>
              <button type="button" class="sb-btn sb-btn-danger" data-book-action="delete" data-book-id="${escapeHtml2(book.id)}" ${state.books.length <= 1 ? "disabled" : ""}>Delete</button>
            </div>
          </div>
        `;
    }).join("");
    return `
      <div class="sb-settings-section">
        <div class="sb-label">Create New Spell Book</div>
        <input type="text" class="sb-input sb-new-book-input" placeholder="Book title (e.g. Session Notes, Lore)…" value="${escapeHtml2(this.newBookName)}" />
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
        ${filters.map((f) => `<button type="button" class="sb-btn${this.scopeFilter === f.id ? " is-active" : ""}" data-scope-filter="${f.id}">${f.label}</button>`).join("")}
      </div>

      <div class="sb-book-cards">
        ${cardsHtml || `<div class="sb-empty">No books match <strong>${escapeHtml2(this.scopeFilter)}</strong>. Create one above or switch filters.</div>`}
      </div>
    `;
  }
  renderSettingsHtml() {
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
              ${s.launcherIconUrl ? `<img class="sb-launcher-media" src="${escapeHtml2(s.launcherIconUrl)}" alt="" />` : renderIconSvg(s.launcherIcon, 20)}
              ${s.launcherDecorUrl ? `<img class="sb-launcher-decor" src="${escapeHtml2(s.launcherDecorUrl)}" alt="" />` : ""}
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
            ${SPELL_ICON_IDS.map((id) => `<button type="button" class="sb-btn sb-btn-icon${!s.launcherIconUrl && s.launcherIcon === id ? " is-active" : ""}" data-launcher-icon="${id}" title="${SPELL_ICON_LABELS[id]}">${renderIconSvg(id, 15)}</button>`).join("")}
          </div>
        </div>

        <div class="sb-field">
          <label class="sb-label">Custom Widget Icon (Image, GIF, or Video)</label>
          <div class="sb-field-row">
            <input type="url" class="sb-input" data-global-setting="launcherIconUrl" placeholder="https://… or upload" value="${escapeHtml2(s.launcherIconUrl ?? "")}" />
            <label class="sb-btn" style="cursor:pointer;">Upload<input type="file" accept="image/*,video/webm,video/mp4" class="sb-launcher-icon-file" style="display:none;" /></label>
            ${s.launcherIconUrl ? `<button type="button" class="sb-btn sb-btn-danger" data-drawer-action="clear-launcher-icon">Clear</button>` : ""}
          </div>
        </div>

        <div class="sb-field">
          <label class="sb-label">Icon Decoration Frame (Optional overlay)</label>
          <div class="sb-field-row">
            <input type="url" class="sb-input" data-global-setting="launcherDecorUrl" placeholder="https://… or upload" value="${escapeHtml2(s.launcherDecorUrl ?? "")}" />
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
  openInlineBook(bookId) {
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
      }
    });
  }
  closeInlineBook() {
    this.inlineBookId = null;
    this.inlineView?.destroy();
    this.inlineView = null;
    this.render();
  }
  bindEvents() {
    const { root, store } = this.opts;
    root.querySelectorAll("[data-drawer-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        this.activeTab = btn.dataset.drawerTab === "settings" ? "settings" : "library";
        this.render();
      });
    });
    root.querySelectorAll("[data-scope-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        this.scopeFilter = btn.dataset.scopeFilter ?? "in-scope";
        this.render();
      });
    });
    const newNameInput = root.querySelector(".sb-new-book-input");
    newNameInput?.addEventListener("input", () => {
      this.newBookName = newNameInput.value;
    });
    const newScopeSelect = root.querySelector(".sb-new-book-scope");
    newScopeSelect?.addEventListener("change", () => {
      this.newBookScope = newScopeSelect.value ?? "global";
    });
    root.querySelectorAll("[data-drawer-action]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const action = btn.dataset.drawerAction;
        if (action === "dismiss-notice") {
          this.statusNotice = null;
          this.render();
        } else if (action === "create-book") {
          const created = store.createBook({
            name: this.newBookName.trim() || "New Spell Book",
            scope: this.newBookScope,
            openImmediately: this.opts.canFloatWidgets()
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
    root.querySelectorAll("[data-launcher-icon]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const iconId = btn.dataset.launcherIcon;
        store.updateSettings({ launcherIcon: iconId, launcherIconUrl: null, launcherIconMime: null });
        this.render();
      });
    });
    const launcherIconFile = root.querySelector(".sb-launcher-icon-file");
    launcherIconFile?.addEventListener("change", async () => {
      const file = launcherIconFile.files?.[0];
      if (!file)
        return;
      try {
        const media = await readMediaAsDataUrl(file);
        store.updateSettings({ launcherIconUrl: media.url, launcherIconMime: media.mime });
        this.render();
      } catch {
        this.statusNotice = "Could not load launcher icon file.";
        this.render();
      }
    });
    const launcherDecorFile = root.querySelector(".sb-launcher-decor-file");
    launcherDecorFile?.addEventListener("change", async () => {
      const file = launcherDecorFile.files?.[0];
      if (!file)
        return;
      try {
        const media = await readMediaAsDataUrl(file);
        store.updateSettings({ launcherDecorUrl: media.url, launcherDecorMime: media.mime });
        this.render();
      } catch {
        this.statusNotice = "Could not load decoration file.";
        this.render();
      }
    });
    const importFile = root.querySelector(".sb-import-file");
    importFile?.addEventListener("change", async () => {
      const file = importFile.files?.[0];
      if (!file)
        return;
      const text = await file.text();
      const result = store.importStateJson(text);
      this.statusNotice = result.ok ? "Imported Spell Book backup." : result.error ?? "Import failed.";
      this.render();
    });
    root.querySelectorAll("[data-book-action]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const action = btn.dataset.bookAction;
        const bookId = btn.dataset.bookId;
        if (!bookId)
          return;
        const book = store.getBook(bookId);
        if (!book)
          return;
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
    root.querySelectorAll("[data-global-setting]").forEach((el) => {
      const key = el.dataset.globalSetting;
      if (!key)
        return;
      const eventName = el.type === "range" ? "input" : "change";
      el.addEventListener(eventName, () => {
        if (key === "glassOpacity")
          store.updateSettings({ glassOpacity: Number(el.value) });
        if (key === "fontScale")
          store.updateSettings({ fontScale: Number(el.value) });
        if (key === "pageAnimation")
          store.updateSettings({ pageAnimation: el.value });
        if (key === "pageAnimationSpeedMs")
          store.updateSettings({ pageAnimationSpeedMs: Number(el.value) });
        if (key === "paginateCharLimit")
          store.updateSettings({ paginateCharLimit: Number(el.value) });
        if (key === "doubleClickToEdit" && el instanceof HTMLInputElement) {
          store.updateSettings({ doubleClickToEdit: el.checked });
        }
        if (key === "showFloatingLauncher" && el instanceof HTMLInputElement) {
          store.updateSettings({ showFloatingLauncher: el.checked });
        }
        if (key === "launcherSize")
          store.updateSettings({ launcherSize: Number(el.value) });
        if (key === "launcherRadius")
          store.updateSettings({ launcherRadius: Number(el.value) });
        if (key === "launcherOpacity")
          store.updateSettings({ launcherOpacity: Number(el.value) });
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
          store.updateSettings({ touchScrollMode: el.value });
        }
      });
    });
  }
}

// src/ui/float-manager.ts
function escapeAttr2(val) {
  return val.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function isVideoMedia(url, mime) {
  if (mime?.toLowerCase().startsWith("video/"))
    return true;
  if (/^data:video\//i.test(url))
    return true;
  return /\.(mp4|webm|mov)(\?|#|$)/i.test(url);
}
function renderLauncherMediaTag(className, url, mime) {
  const safeUrl = escapeAttr2(url);
  if (isVideoMedia(url, mime)) {
    return `<video class="${className}" src="${safeUrl}" autoplay loop muted playsinline preload="metadata" aria-hidden="true" draggable="false"></video>`;
  }
  return `<img class="${className}" src="${safeUrl}" alt="" draggable="false" />`;
}

class FloatWidgetManager {
  ctx;
  store;
  active = new Map;
  launcher = null;
  unsubStore = null;
  floatPermissionAvailable = true;
  destroyed = false;
  constructor(ctx, store) {
    this.ctx = ctx;
    this.store = store;
    this.floatPermissionAvailable = typeof ctx.ui?.createFloatWidget === "function";
    this.unsubStore = store.subscribe(() => this.sync());
    this.sync();
  }
  canFloat() {
    return this.floatPermissionAvailable;
  }
  sync() {
    if (this.destroyed || !this.floatPermissionAvailable)
      return;
    const settings = this.store.getState().settings;
    const desiredBooks = this.store.getVisibleFloatingBooks();
    const desiredIds = new Set(desiredBooks.map((b) => b.id));
    if (settings.showFloatingLauncher) {
      if (!this.launcher) {
        this.mountLauncher();
      }
      if (this.launcher) {
        this.renderLauncher(desiredBooks.length);
      }
    } else if (this.launcher) {
      this.destroyLauncher();
    }
    if (!this.floatPermissionAvailable)
      return;
    for (const [bookId, managed] of this.active.entries()) {
      if (!desiredIds.has(bookId)) {
        this.destroyManaged(bookId, managed);
      }
    }
    for (const book of desiredBooks) {
      const existing = this.active.get(book.id);
      if (existing) {
        if (typeof existing.handle.setTouchScrollMode === "function") {
          existing.handle.setTouchScrollMode(settings.touchScrollMode);
        }
        continue;
      }
      this.mountBook(book);
    }
  }
  mountLauncher() {
    const settings = this.store.getState().settings;
    const size = settings.launcherSize;
    let handle;
    try {
      handle = this.ctx.ui.createFloatWidget({
        width: size,
        height: size,
        initialPosition: { x: settings.launcherX, y: settings.launcherY },
        snapToEdge: settings.snapToEdge,
        tooltip: "Open Spell Book",
        chromeless: true
      });
    } catch {
      this.floatPermissionAvailable = false;
      return;
    }
    handle.root.style.width = `${size}px`;
    handle.root.style.height = `${size}px`;
    handle.root.style.opacity = String(settings.launcherOpacity);
    const unsubDragEnd = handle.onDragEnd((pos) => {
      if (this.destroyed)
        return;
      this.store.updateSettings({
        launcherX: Math.round(pos.x),
        launcherY: Math.round(pos.y)
      });
    });
    this.launcher = { handle, unsubDragEnd, lastSize: size, lastSignature: "" };
  }
  renderLauncher(openCount) {
    if (!this.launcher)
      return;
    const settings = this.store.getState().settings;
    const { handle } = this.launcher;
    const root = handle.root;
    const size = settings.launcherSize;
    if (size !== this.launcher.lastSize) {
      this.launcher.lastSize = size;
      handle.setSize?.(size, size);
      root.style.width = `${size}px`;
      root.style.height = `${size}px`;
    }
    root.style.opacity = String(settings.launcherOpacity);
    const sig = [
      openCount,
      settings.launcherRadius,
      settings.launcherIcon,
      settings.launcherIconUrl ?? "",
      settings.launcherIconMime ?? "",
      settings.launcherDecorUrl ?? "",
      settings.launcherDecorMime ?? ""
    ].join("|");
    if (sig === this.launcher.lastSignature)
      return;
    this.launcher.lastSignature = sig;
    const title = openCount > 0 ? `Spell Book (${openCount} open — click to hide)` : "Open Spell Book";
    const hasCustomIcon = Boolean(settings.launcherIconUrl);
    const hasDecor = Boolean(settings.launcherDecorUrl);
    const iconSvgSize = Math.max(18, Math.round(size * 0.46));
    const innerMedia = hasCustomIcon ? renderLauncherMediaTag("sb-launcher-media", settings.launcherIconUrl, settings.launcherIconMime) : renderIconSvg(settings.launcherIcon, iconSvgSize);
    const decorMedia = hasDecor ? renderLauncherMediaTag("sb-launcher-decor", settings.launcherDecorUrl, settings.launcherDecorMime) : "";
    const classes = [
      "sb-launcher",
      openCount > 0 ? "is-open" : "",
      hasCustomIcon ? "is-custom-icon" : "",
      hasDecor ? "is-decorated" : ""
    ].filter(Boolean).join(" ");
    root.innerHTML = `
      <button type="button" class="${classes}" style="border-radius:${settings.launcherRadius}%;" title="${escapeAttr2(title)}" aria-label="${escapeAttr2(title)}">
        ${innerMedia}
        ${decorMedia}
        ${openCount > 0 ? `<span class="sb-launcher-badge">${openCount}</span>` : ""}
      </button>
    `;
    root.querySelectorAll?.("video").forEach((video) => {
      video.muted = true;
      try {
        video.play();
      } catch {}
    });
    const btn = root.querySelector(".sb-launcher");
    if (!btn)
      return;
    let downX = 0;
    let downY = 0;
    btn.addEventListener("pointerdown", (ev) => {
      downX = ev.clientX;
      downY = ev.clientY;
    });
    btn.addEventListener("click", (ev) => {
      const moved = Math.hypot(ev.clientX - downX, ev.clientY - downY);
      if (moved > 6)
        return;
      ev.stopPropagation();
      this.store.toggleQuickOpen();
    });
  }
  destroyLauncher() {
    if (!this.launcher)
      return;
    this.launcher.handle.root.querySelectorAll?.("video").forEach((video) => {
      try {
        video.pause();
      } catch {}
    });
    this.launcher.unsubDragEnd();
    try {
      this.launcher.handle.destroy();
    } catch {}
    this.launcher = null;
  }
  mountBook(book) {
    const settings = this.store.getState().settings;
    let handle;
    try {
      handle = this.ctx.ui.createFloatWidget({
        width: book.windowState.width,
        height: book.windowState.height,
        initialPosition: { x: book.windowState.x, y: book.windowState.y },
        snapToEdge: settings.snapToEdge,
        tooltip: book.name,
        chromeless: true,
        touchScrollMode: settings.touchScrollMode
      });
    } catch {
      this.floatPermissionAvailable = false;
      return;
    }
    handle.root.style.width = "100%";
    handle.root.style.height = "100%";
    const unsubDragEnd = handle.onDragEnd((pos) => {
      if (this.destroyed)
        return;
      this.store.updateWindowState(book.id, { x: Math.round(pos.x), y: Math.round(pos.y) }, true);
    });
    const view = new SpellBookView({
      container: handle.root,
      store: this.store,
      bookId: book.id,
      mode: "float",
      onClose: () => {
        this.store.setBookOpen(book.id, false);
      },
      onSelectBook: (nextBookId) => {
        this.store.setBookOpen(book.id, false);
        this.store.setBookOpen(nextBookId, true);
      },
      onResize: (width, height) => {
        handle.setSize(width, height);
      },
      onToggleFullscreen: () => {
        if (typeof handle.setFullscreen === "function" && typeof handle.isFullscreen === "function") {
          handle.setFullscreen(!handle.isFullscreen());
        }
      },
      isFullscreen: () => typeof handle.isFullscreen === "function" ? handle.isFullscreen() : false
    });
    this.active.set(book.id, {
      bookId: book.id,
      handle,
      view,
      unsubDragEnd
    });
  }
  destroyManaged(bookId, managed) {
    managed.unsubDragEnd();
    managed.view.destroy();
    try {
      managed.handle.destroy();
    } catch {}
    this.active.delete(bookId);
  }
  destroy() {
    this.destroyed = true;
    this.unsubStore?.();
    this.unsubStore = null;
    this.destroyLauncher();
    for (const [bookId, managed] of Array.from(this.active.entries())) {
      this.destroyManaged(bookId, managed);
    }
  }
}

// src/shared/pagination.ts
function splitMarkdownIntoPages(fullContent, limit, generateId, existingPages = []) {
  const safeLimit = Math.max(400, Math.floor(limit || 2800));
  const normalized = fullContent.replace(/\r\n/g, `
`);
  if (normalized.length <= safeLimit) {
    return [
      {
        id: existingPages[0]?.id ?? generateId(),
        content: normalized
      }
    ];
  }
  const chunks = [];
  let remaining = normalized;
  while (remaining.length > safeLimit) {
    let splitIdx = remaining.lastIndexOf(`

`, safeLimit);
    if (splitIdx < safeLimit * 0.55) {
      splitIdx = remaining.lastIndexOf(`
`, safeLimit);
    }
    if (splitIdx < safeLimit * 0.65) {
      splitIdx = remaining.lastIndexOf(" ", safeLimit);
    }
    if (splitIdx < safeLimit * 0.5) {
      splitIdx = safeLimit;
    }
    const head = remaining.slice(0, splitIdx).trimEnd();
    chunks.push(head);
    remaining = remaining.slice(splitIdx).replace(/^\n+/, "");
  }
  if (remaining.length > 0 || chunks.length === 0) {
    chunks.push(remaining);
  }
  return chunks.map((content, idx) => ({
    id: existingPages[idx]?.id ?? generateId(),
    content
  }));
}
function autoPaginateEntry(entry, limit, generateId) {
  if (!entry.pages || entry.pages.length === 0) {
    entry.pages = [{ id: generateId(), content: "" }];
    return true;
  }
  const combined = entry.pages.map((p) => p.content).join(`

`);
  if (combined.length <= limit && entry.pages.length === 1) {
    return false;
  }
  const nextPages = splitMarkdownIntoPages(combined, limit, generateId, entry.pages);
  const changed = nextPages.length !== entry.pages.length || nextPages.some((p, i) => p.content !== entry.pages[i]?.content);
  if (changed) {
    entry.pages = nextPages;
  }
  return changed;
}

// src/shared/types.ts
var MAX_FLOATING_BOOKS = 4;
var DEFAULT_SETTINGS = {
  glassOpacity: 0.78,
  fontScale: 1,
  pageAnimation: "flip",
  pageAnimationSpeedMs: 220,
  autoPaginate: true,
  paginateCharLimit: 2800,
  doubleClickToEdit: true,
  snapToEdge: true,
  touchScrollMode: "guarded",
  showFloatingLauncher: true,
  launcherX: 24,
  launcherY: 140,
  launcherSize: 48,
  launcherRadius: 50,
  launcherOpacity: 1,
  launcherIcon: "wizard-hat",
  launcherIconUrl: null,
  launcherIconMime: null,
  launcherDecorUrl: null,
  launcherDecorMime: null
};
function createDefaultWindowState(index = 0) {
  const offset = index % 4 * 32;
  return {
    isOpen: false,
    x: 96 + offset,
    y: 88 + offset,
    width: 680,
    height: 540,
    locked: false,
    activeEntryId: null,
    activePageIndex: 0,
    sidebarCollapsed: false
  };
}

// src/shared/state.ts
var VALID_SCOPES = new Set(["global", "character", "chat"]);
var VALID_ANIMATIONS = new Set(["flip", "fade", "slide", "none"]);
var VALID_TOUCH_MODES = new Set(["guarded", "native"]);
var VALID_ICONS = new Set(SPELL_ICON_IDS);
function clamp(n, min, max, fallback) {
  return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : fallback;
}
function normalizeSettings(raw) {
  const input = raw ?? {};
  return {
    glassOpacity: clamp(Number(input.glassOpacity), 0.15, 0.98, DEFAULT_SETTINGS.glassOpacity),
    fontScale: clamp(Number(input.fontScale), 0.75, 1.4, DEFAULT_SETTINGS.fontScale),
    pageAnimation: VALID_ANIMATIONS.has(input.pageAnimation) ? input.pageAnimation : DEFAULT_SETTINGS.pageAnimation,
    pageAnimationSpeedMs: clamp(Number(input.pageAnimationSpeedMs), 80, 800, DEFAULT_SETTINGS.pageAnimationSpeedMs),
    autoPaginate: typeof input.autoPaginate === "boolean" ? input.autoPaginate : DEFAULT_SETTINGS.autoPaginate,
    paginateCharLimit: clamp(Number(input.paginateCharLimit), 600, 12000, DEFAULT_SETTINGS.paginateCharLimit),
    doubleClickToEdit: typeof input.doubleClickToEdit === "boolean" ? input.doubleClickToEdit : DEFAULT_SETTINGS.doubleClickToEdit,
    snapToEdge: typeof input.snapToEdge === "boolean" ? input.snapToEdge : DEFAULT_SETTINGS.snapToEdge,
    touchScrollMode: VALID_TOUCH_MODES.has(input.touchScrollMode) ? input.touchScrollMode : DEFAULT_SETTINGS.touchScrollMode,
    showFloatingLauncher: typeof input.showFloatingLauncher === "boolean" ? input.showFloatingLauncher : DEFAULT_SETTINGS.showFloatingLauncher,
    launcherX: clamp(Number(input.launcherX), 0, 4096, DEFAULT_SETTINGS.launcherX),
    launcherY: clamp(Number(input.launcherY), 0, 4096, DEFAULT_SETTINGS.launcherY),
    launcherSize: clamp(Number(input.launcherSize), 36, 80, DEFAULT_SETTINGS.launcherSize),
    launcherRadius: clamp(Number(input.launcherRadius), 0, 50, DEFAULT_SETTINGS.launcherRadius),
    launcherOpacity: clamp(Number(input.launcherOpacity), 0.25, 1, DEFAULT_SETTINGS.launcherOpacity),
    launcherIcon: VALID_ICONS.has(input.launcherIcon) ? input.launcherIcon : DEFAULT_SETTINGS.launcherIcon,
    launcherIconUrl: typeof input.launcherIconUrl === "string" && input.launcherIconUrl.trim() ? input.launcherIconUrl.trim() : null,
    launcherIconMime: typeof input.launcherIconMime === "string" && input.launcherIconMime.trim() ? input.launcherIconMime.trim() : null,
    launcherDecorUrl: typeof input.launcherDecorUrl === "string" && input.launcherDecorUrl.trim() ? input.launcherDecorUrl.trim() : null,
    launcherDecorMime: typeof input.launcherDecorMime === "string" && input.launcherDecorMime.trim() ? input.launcherDecorMime.trim() : null
  };
}
function normalizeState(raw, generateId) {
  if (!raw || typeof raw !== "object")
    return null;
  const candidate = raw;
  if (!Array.isArray(candidate.books))
    return null;
  const now = new Date().toISOString();
  const books = candidate.books.filter((b) => Boolean(b && typeof b === "object")).map((book, idx) => {
    const icon = VALID_ICONS.has(book.icon) ? book.icon : "book";
    const scope = VALID_SCOPES.has(book.scope) ? book.scope : "global";
    const entries = Array.isArray(book.entries) ? book.entries.filter((e) => Boolean(e && typeof e === "object")).map((entry) => {
      const pages = Array.isArray(entry.pages) && entry.pages.length > 0 ? entry.pages.map((p) => ({
        id: typeof p?.id === "string" && p.id ? p.id : generateId(),
        content: typeof p?.content === "string" ? p.content : ""
      })) : [{ id: generateId(), content: "" }];
      return {
        id: typeof entry.id === "string" && entry.id ? entry.id : generateId(),
        title: typeof entry.title === "string" && entry.title.trim() ? entry.title.trim() : "Untitled Note",
        icon: VALID_ICONS.has(entry.icon) ? entry.icon : "scroll",
        pages,
        updatedAt: typeof entry.updatedAt === "string" ? entry.updatedAt : now
      };
    }) : [];
    const fallbackWin = createDefaultWindowState(idx);
    const rawWin = book.windowState ?? fallbackWin;
    const activeEntryId = typeof rawWin.activeEntryId === "string" && entries.some((e) => e.id === rawWin.activeEntryId) ? rawWin.activeEntryId : entries[0]?.id ?? null;
    const activeEntry = entries.find((e) => e.id === activeEntryId);
    const maxPage = Math.max(0, (activeEntry?.pages.length ?? 1) - 1);
    return {
      id: typeof book.id === "string" && book.id ? book.id : generateId(),
      name: typeof book.name === "string" && book.name.trim() ? book.name.trim() : "Spell Book",
      icon,
      scope,
      scopeTargetId: scope === "global" ? null : typeof book.scopeTargetId === "string" ? book.scopeTargetId : null,
      scopeTargetLabel: scope === "global" ? null : typeof book.scopeTargetLabel === "string" ? book.scopeTargetLabel : null,
      backgroundUrl: typeof book.backgroundUrl === "string" && book.backgroundUrl.trim() ? book.backgroundUrl.trim() : null,
      backgroundBlur: clamp(Number(book.backgroundBlur), 0, 24, 4),
      backgroundOpacity: clamp(Number(book.backgroundOpacity), 0, 1, 0.25),
      accentColor: typeof book.accentColor === "string" && book.accentColor.trim() ? book.accentColor.trim() : null,
      shortcut: typeof book.shortcut === "string" && book.shortcut.trim() ? book.shortcut.trim() : null,
      entries,
      windowState: {
        isOpen: Boolean(rawWin.isOpen),
        x: clamp(Number(rawWin.x), 0, 4096, fallbackWin.x),
        y: clamp(Number(rawWin.y), 0, 4096, fallbackWin.y),
        width: clamp(Number(rawWin.width), 320, 1800, fallbackWin.width),
        height: clamp(Number(rawWin.height), 260, 1400, fallbackWin.height),
        locked: Boolean(rawWin.locked),
        activeEntryId,
        activePageIndex: clamp(Number(rawWin.activePageIndex), 0, maxPage, 0),
        sidebarCollapsed: Boolean(rawWin.sidebarCollapsed)
      },
      createdAt: typeof book.createdAt === "string" ? book.createdAt : now,
      updatedAt: typeof book.updatedAt === "string" ? book.updatedAt : now
    };
  });
  const lastActiveBookId = typeof candidate.lastActiveBookId === "string" && books.some((b) => b.id === candidate.lastActiveBookId) ? candidate.lastActiveBookId : books[0]?.id ?? null;
  return {
    schemaVersion: 1,
    books,
    settings: normalizeSettings(candidate.settings),
    lastActiveBookId
  };
}

// src/ui/store.ts
var EXTENSION_TAG = "[Spell Book]";
function requireFrontendUuid(ctx) {
  const cap = ctx.host?.capabilities?.["frontend-uuid-v1"] ?? 0;
  const uuidApi = ctx.uuid;
  if (!uuidApi || cap < 1) {
    throw new Error(`${EXTENSION_TAG} Requires Lumiverse host capability 'frontend-uuid-v1'.`);
  }
  return () => uuidApi.v7();
}

class SpellBookStore {
  ctx;
  state = {
    schemaVersion: 1,
    books: [],
    settings: { ...DEFAULT_SETTINGS },
    lastActiveBookId: null
  };
  loaded = false;
  activeContext = { chatId: null, characterId: null };
  listeners = new Set;
  clientId;
  generateId;
  saveTimer = null;
  unsubBackend = null;
  unsubStateSelector = null;
  unsubChatSwitched = null;
  destroyed = false;
  constructor(ctx) {
    this.ctx = ctx;
    this.generateId = requireFrontendUuid(ctx);
    this.clientId = this.generateId();
  }
  start() {
    this.readActiveChatFromHost();
    this.unsubBackend = this.ctx.onBackendMessage((raw) => {
      if (this.destroyed || !raw || typeof raw !== "object")
        return;
      const msg = raw;
      if (msg.type === "spellbook:state") {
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
      this.unsubStateSelector = this.ctx.state.subscribe("chat.active", (val) => {
        if (this.destroyed)
          return;
        this.setActiveContext({
          chatId: val?.chatId ?? null,
          characterId: val?.characterId ?? null,
          avatarImageId: val?.avatarImageId ?? null
        });
      });
    }
    if (this.ctx.events?.on) {
      this.unsubChatSwitched = this.ctx.events.on("CHAT_SWITCHED", (payload) => {
        if (this.destroyed)
          return;
        const p = payload;
        if (this.ctx.state?.get) {
          this.readActiveChatFromHost();
        } else {
          this.setActiveContext({
            ...this.activeContext,
            chatId: p?.chatId ?? null
          });
        }
      });
    }
    const loadMsg = {
      type: "spellbook:load",
      requestId: this.generateId()
    };
    this.ctx.sendToBackend(loadMsg);
  }
  destroy() {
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
  readActiveChatFromHost() {
    try {
      const current = this.ctx.state?.get("chat.active");
      if (current) {
        this.activeContext = {
          chatId: current.chatId ?? null,
          characterId: current.characterId ?? null,
          avatarImageId: current.avatarImageId ?? null
        };
      }
    } catch {}
  }
  setActiveContext(next) {
    if (next.chatId === this.activeContext.chatId && next.characterId === this.activeContext.characterId) {
      return;
    }
    this.activeContext = {
      chatId: next.chatId ?? null,
      characterId: next.characterId ?? null,
      avatarImageId: next.avatarImageId ?? null
    };
    this.emit();
  }
  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }
  emit() {
    for (const listener of this.listeners) {
      listener();
    }
  }
  scheduleSave(immediate = false) {
    if (this.destroyed)
      return;
    if (this.saveTimer) {
      clearTimeout(this.saveTimer);
      this.saveTimer = null;
    }
    const push = () => {
      if (this.destroyed)
        return;
      const msg = {
        type: "spellbook:save",
        state: structuredClone(this.state),
        requestId: this.generateId(),
        clientId: this.clientId
      };
      this.ctx.sendToBackend(msg);
    };
    if (immediate) {
      push();
    } else {
      this.saveTimer = setTimeout(push, 180);
    }
  }
  isLoaded() {
    return this.loaded;
  }
  getState() {
    return this.state;
  }
  getActiveContext() {
    return this.activeContext;
  }
  getBook(bookId) {
    if (!bookId)
      return;
    return this.state.books.find((b) => b.id === bookId);
  }
  getMaxFloatingBooks() {
    return this.state.settings.showFloatingLauncher ? MAX_FLOATING_BOOKS - 1 : MAX_FLOATING_BOOKS;
  }
  getVisibleFloatingBooks() {
    return getVisibleFloatingBooks(this.state.books, this.activeContext, this.getMaxFloatingBooks());
  }
  toggleQuickOpen() {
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
    const preferred = inScopeBooks.find((b) => b.id === this.state.lastActiveBookId) ?? inScopeBooks[0] ?? null;
    if (!preferred) {
      return { opened: false, bookId: null };
    }
    preferred.windowState.isOpen = true;
    this.state.lastActiveBookId = preferred.id;
    this.emit();
    this.scheduleSave(true);
    return { opened: true, bookId: preferred.id };
  }
  createBook(options) {
    const now = new Date().toISOString();
    const bookId = this.generateId();
    const entryId = this.generateId();
    const pageId = this.generateId();
    let scopeTargetId = null;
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
    const book = {
      id: bookId,
      name: options.name.trim() || "New Spell Book",
      icon: options.icon ?? "book",
      scope: scopeTargetId ? options.scope : "global",
      scopeTargetId: scopeTargetId ?? null,
      scopeTargetLabel: scopeTargetId ? options.scopeTargetLabel ?? null : null,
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
          pages: [{ id: pageId, content: `# ${options.name.trim() || "New Spell Book"}

Start writing your notes here...` }],
          updatedAt: now
        }
      ],
      windowState: win,
      createdAt: now,
      updatedAt: now
    };
    this.state.books.push(book);
    this.state.lastActiveBookId = book.id;
    this.emit();
    this.scheduleSave(true);
    return book;
  }
  duplicateBook(bookId) {
    const source = this.getBook(bookId);
    if (!source)
      return null;
    const now = new Date().toISOString();
    const clone = {
      ...structuredClone(source),
      id: this.generateId(),
      name: `${source.name} (Copy)`,
      createdAt: now,
      updatedAt: now,
      windowState: {
        ...createDefaultWindowState(this.state.books.length),
        isOpen: false
      },
      entries: source.entries.map((e) => ({
        ...structuredClone(e),
        id: this.generateId(),
        pages: e.pages.map((p) => ({ id: this.generateId(), content: p.content }))
      }))
    };
    clone.windowState.activeEntryId = clone.entries[0]?.id ?? null;
    this.state.books.push(clone);
    this.emit();
    this.scheduleSave(true);
    return clone;
  }
  deleteBook(bookId) {
    const idx = this.state.books.findIndex((b) => b.id === bookId);
    if (idx === -1)
      return;
    this.state.books.splice(idx, 1);
    if (this.state.lastActiveBookId === bookId) {
      this.state.lastActiveBookId = this.state.books[0]?.id ?? null;
    }
    this.emit();
    this.scheduleSave(true);
  }
  updateBook(bookId, patch) {
    const book = this.getBook(bookId);
    if (!book)
      return;
    Object.assign(book, patch, { updatedAt: new Date().toISOString() });
    if (book.scope === "global") {
      book.scopeTargetId = null;
      book.scopeTargetLabel = null;
    }
    this.emit();
    this.scheduleSave();
  }
  bindBookScope(bookId, scope, customLabel) {
    const book = this.getBook(bookId);
    if (!book)
      return false;
    if (scope === "global") {
      book.scope = "global";
      book.scopeTargetId = null;
      book.scopeTargetLabel = null;
    } else if (scope === "character") {
      if (!this.activeContext.characterId)
        return false;
      book.scope = "character";
      book.scopeTargetId = this.activeContext.characterId;
      book.scopeTargetLabel = customLabel ?? book.scopeTargetLabel ?? null;
    } else if (scope === "chat") {
      if (!this.activeContext.chatId)
        return false;
      book.scope = "chat";
      book.scopeTargetId = this.activeContext.chatId;
      book.scopeTargetLabel = customLabel ?? book.scopeTargetLabel ?? null;
    }
    book.updatedAt = new Date().toISOString();
    this.emit();
    this.scheduleSave(true);
    return true;
  }
  setBookOpen(bookId, open) {
    const book = this.getBook(bookId);
    if (!book)
      return { ok: false, reason: "Book not found." };
    if (open) {
      if (!isBookInScope(book, this.activeContext)) {
        return {
          ok: false,
          reason: "This book is scoped to a different chat or character. Open it inline in the Drawer or switch to its scope."
        };
      }
      const currentlyOpen = this.getVisibleFloatingBooks();
      const maxFloating = this.getMaxFloatingBooks();
      if (!book.windowState.isOpen && currentlyOpen.length >= maxFloating) {
        return {
          ok: false,
          reason: `Up to ${maxFloating} floating books can be open at once${this.state.settings.showFloatingLauncher ? " while the floating launcher is enabled" : ""}. Close one first.`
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
  updateWindowState(bookId, patch, immediate = false) {
    const book = this.getBook(bookId);
    if (!book)
      return;
    Object.assign(book.windowState, patch);
    this.emit();
    this.scheduleSave(immediate);
  }
  createEntry(bookId, title = "New Note", icon = "scroll") {
    const book = this.getBook(bookId);
    if (!book)
      return null;
    const now = new Date().toISOString();
    const entry = {
      id: this.generateId(),
      title: title.trim() || "New Note",
      icon,
      pages: [{ id: this.generateId(), content: `# ${title.trim() || "New Note"}

` }],
      updatedAt: now
    };
    book.entries.push(entry);
    book.windowState.activeEntryId = entry.id;
    book.windowState.activePageIndex = 0;
    book.updatedAt = now;
    this.emit();
    this.scheduleSave(true);
    return entry;
  }
  updateEntry(bookId, entryId, patch) {
    const book = this.getBook(bookId);
    const entry = book?.entries.find((e) => e.id === entryId);
    if (!book || !entry)
      return;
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
  deleteEntry(bookId, entryId) {
    const book = this.getBook(bookId);
    if (!book)
      return;
    const idx = book.entries.findIndex((e) => e.id === entryId);
    if (idx === -1)
      return;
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
  reorderEntry(bookId, fromEntryId, toEntryId) {
    const book = this.getBook(bookId);
    if (!book || fromEntryId === toEntryId)
      return;
    const fromIdx = book.entries.findIndex((e) => e.id === fromEntryId);
    const toIdx = book.entries.findIndex((e) => e.id === toEntryId);
    if (fromIdx === -1 || toIdx === -1)
      return;
    const [moved] = book.entries.splice(fromIdx, 1);
    if (!moved)
      return;
    book.entries.splice(toIdx, 0, moved);
    book.updatedAt = new Date().toISOString();
    this.emit();
    this.scheduleSave(true);
  }
  moveEntryToBook(fromBookId, entryId, targetBookId) {
    if (fromBookId === targetBookId)
      return false;
    const fromBook = this.getBook(fromBookId);
    const targetBook = this.getBook(targetBookId);
    if (!fromBook || !targetBook)
      return false;
    const idx = fromBook.entries.findIndex((e) => e.id === entryId);
    if (idx === -1)
      return false;
    const [entry] = fromBook.entries.splice(idx, 1);
    if (!entry)
      return false;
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
  setPageContent(bookId, entryId, pageIndex, content) {
    const book = this.getBook(bookId);
    const entry = book?.entries.find((e) => e.id === entryId);
    if (!book || !entry)
      return;
    const page = entry.pages[pageIndex];
    if (!page)
      return;
    page.content = content;
    entry.updatedAt = new Date().toISOString();
    book.updatedAt = entry.updatedAt;
    this.emit();
    this.scheduleSave();
  }
  addPage(bookId, entryId) {
    const book = this.getBook(bookId);
    const entry = book?.entries.find((e) => e.id === entryId);
    if (!book || !entry)
      return;
    entry.pages.push({ id: this.generateId(), content: "" });
    book.windowState.activePageIndex = entry.pages.length - 1;
    entry.updatedAt = new Date().toISOString();
    book.updatedAt = entry.updatedAt;
    this.emit();
    this.scheduleSave(true);
  }
  deletePage(bookId, entryId, pageIndex) {
    const book = this.getBook(bookId);
    const entry = book?.entries.find((e) => e.id === entryId);
    if (!book || !entry || entry.pages.length <= 1)
      return;
    entry.pages.splice(pageIndex, 1);
    book.windowState.activePageIndex = Math.min(pageIndex, entry.pages.length - 1);
    entry.updatedAt = new Date().toISOString();
    book.updatedAt = entry.updatedAt;
    this.emit();
    this.scheduleSave(true);
  }
  autoPaginate(bookId, entryId) {
    const book = this.getBook(bookId);
    const entry = book?.entries.find((e) => e.id === entryId);
    if (!book || !entry)
      return false;
    const changed = autoPaginateEntry(entry, this.state.settings.paginateCharLimit, this.generateId);
    if (changed) {
      book.windowState.activePageIndex = Math.min(book.windowState.activePageIndex, Math.max(0, entry.pages.length - 1));
      entry.updatedAt = new Date().toISOString();
      book.updatedAt = entry.updatedAt;
      this.emit();
      this.scheduleSave(true);
    }
    return changed;
  }
  updateSettings(patch) {
    this.state.settings = normalizeSettings({ ...this.state.settings, ...patch });
    this.emit();
    this.scheduleSave(true);
  }
  exportStateJson() {
    return JSON.stringify(this.state, null, 2);
  }
  importStateJson(rawJson) {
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
  resetToDefault() {
    const msg = {
      type: "spellbook:reset",
      requestId: this.generateId(),
      clientId: this.clientId
    };
    this.ctx.sendToBackend(msg);
  }
}

// src/ui/styles.ts
var SPELL_BOOK_STYLES = `
/* ==========================================================================
   Spell Book — Canonical Scoped Styles (.sb-*)
   ========================================================================== */

.sb-root,
.sb-drawer {
  --sb-accent: var(--accent, var(--primary, #a78bfa));
  --sb-accent-soft: color-mix(in srgb, var(--sb-accent) 18%, transparent);
  --sb-bg-base: var(--surface-primary, var(--bg-primary, #13121c));
  --sb-bg-elevated: var(--surface-secondary, var(--bg-secondary, #1c1a29));
  --sb-border: var(--border-subtle, rgba(255, 255, 255, 0.12));
  --sb-text: var(--text-primary, #f3f1fb);
  --sb-text-muted: var(--text-secondary, #a8a3bf);
  --sb-danger: #f87171;
  --sb-glass-opacity: 0.78;
  --sb-font-scale: 1;
  --sb-anim-ms: 220ms;
  --sb-radius: 14px;
  font-family: var(--font-sans, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif);
  color: var(--sb-text);
  box-sizing: border-box;
}

.sb-root *,
.sb-drawer * {
  box-sizing: border-box;
}

/* ---------- Shared buttons, inputs, badges ---------- */

.sb-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 5px 10px;
  border-radius: 8px;
  border: 1px solid var(--sb-border);
  background: rgba(255, 255, 255, 0.05);
  color: var(--sb-text);
  font-size: 12px;
  font-weight: 500;
  line-height: 1.2;
  cursor: pointer;
  transition: background 140ms ease, border-color 140ms ease, color 140ms ease, transform 100ms ease;
  white-space: nowrap;
}

.sb-btn:hover:not(:disabled) {
  background: rgba(255, 255, 255, 0.11);
  border-color: color-mix(in srgb, var(--sb-accent) 45%, var(--sb-border));
}

.sb-btn:active:not(:disabled) {
  transform: translateY(1px);
}

.sb-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.sb-btn-primary {
  background: var(--sb-accent-soft);
  border-color: color-mix(in srgb, var(--sb-accent) 55%, transparent);
  color: var(--sb-text);
}

.sb-btn-primary:hover:not(:disabled) {
  background: color-mix(in srgb, var(--sb-accent) 30%, transparent);
}

.sb-btn-danger:hover:not(:disabled) {
  border-color: rgba(248, 113, 113, 0.6);
  color: var(--sb-danger);
  background: rgba(248, 113, 113, 0.12);
}

.sb-btn-icon {
  padding: 5px;
  width: 28px;
  height: 28px;
}

.sb-btn.is-active {
  background: var(--sb-accent-soft);
  border-color: var(--sb-accent);
  color: var(--sb-text);
}

.sb-input,
.sb-select,
.sb-textarea {
  width: 100%;
  border-radius: 8px;
  border: 1px solid var(--sb-border);
  background: rgba(0, 0, 0, 0.28);
  color: var(--sb-text);
  font: inherit;
  font-size: 13px;
  padding: 6px 10px;
  outline: none;
  transition: border-color 140ms ease, box-shadow 140ms ease;
}

.sb-input:focus,
.sb-select:focus,
.sb-textarea:focus {
  border-color: var(--sb-accent);
  box-shadow: 0 0 0 2px var(--sb-accent-soft);
}

.sb-select option {
  background: #1b1827;
  color: #f3f1fb;
}

.sb-scope-badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 7px;
  border-radius: 999px;
  font-size: 10.5px;
  font-weight: 600;
  letter-spacing: 0.02em;
  text-transform: uppercase;
  border: 1px solid transparent;
}

.sb-scope-badge[data-scope="global"] {
  background: rgba(96, 165, 250, 0.16);
  border-color: rgba(96, 165, 250, 0.38);
  color: #93c5fd;
}

.sb-scope-badge[data-scope="character"] {
  background: rgba(192, 132, 252, 0.18);
  border-color: rgba(192, 132, 252, 0.42);
  color: #d8b4fe;
}

.sb-scope-badge[data-scope="chat"] {
  background: rgba(52, 211, 153, 0.16);
  border-color: rgba(52, 211, 153, 0.38);
  color: #6ee7b7;
}

/* ---------- Book Window / Surface ---------- */

.sb-root {
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  min-height: 240px;
  border-radius: var(--sb-radius);
  overflow: hidden;
  border: 1px solid var(--sb-border);
  background: color-mix(in srgb, var(--sb-bg-base) calc(var(--sb-glass-opacity) * 100%), transparent);
  backdrop-filter: blur(18px) saturate(1.25);
  -webkit-backdrop-filter: blur(18px) saturate(1.25);
  box-shadow: 0 18px 48px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.08);
}

.sb-root.sb-mode-inline {
  border-radius: 12px;
  min-height: 440px;
  height: 100%;
  box-shadow: none;
}

.sb-root.sb-mode-popout {
  border-radius: 0;
  border: none;
  box-shadow: none;
}

.sb-bg-layer {
  position: absolute;
  inset: -12px;
  background-size: cover;
  background-position: center;
  pointer-events: none;
  z-index: 0;
  transition: opacity 220ms ease, filter 220ms ease;
}

.sb-chrome {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  min-height: 0;
}

/* Header */
.sb-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 10px;
  border-bottom: 1px solid var(--sb-border);
  background: rgba(0, 0, 0, 0.22);
  user-select: none;
  flex-shrink: 0;
}

.sb-header-left {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  flex: 1;
}

.sb-book-title-wrap {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}

.sb-book-select {
  max-width: 185px;
  background: transparent;
  border: 1px solid transparent;
  color: var(--sb-text);
  font-size: 13px;
  font-weight: 600;
  padding: 3px 6px;
  border-radius: 6px;
  cursor: pointer;
}

.sb-book-select:hover,
.sb-book-select:focus {
  background: rgba(255, 255, 255, 0.08);
  border-color: var(--sb-border);
}

.sb-header-actions {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
}

/* Main Body */
.sb-body {
  display: flex;
  flex: 1;
  min-height: 0;
  overflow: hidden;
  position: relative;
}

/* Entry Sidebar */
.sb-sidebar {
  width: 196px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  border-right: 1px solid var(--sb-border);
  background: rgba(0, 0, 0, 0.16);
  min-height: 0;
}

.sb-sidebar.is-collapsed {
  display: none;
}

.sb-sidebar-top {
  padding: 8px;
  display: flex;
  gap: 6px;
  border-bottom: 1px solid var(--sb-border);
}

.sb-entry-list {
  flex: 1;
  overflow-y: auto;
  padding: 6px;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.sb-entry-item {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 6px 8px;
  border-radius: 8px;
  border: 1px solid transparent;
  cursor: pointer;
  font-size: 12.5px;
  color: var(--sb-text-muted);
  transition: background 120ms ease, color 120ms ease, border-color 120ms ease;
}

.sb-entry-item:hover {
  background: rgba(255, 255, 255, 0.06);
  color: var(--sb-text);
}

.sb-entry-item.is-active {
  background: var(--sb-accent-soft);
  border-color: color-mix(in srgb, var(--sb-accent) 45%, transparent);
  color: var(--sb-text);
  font-weight: 500;
}

.sb-entry-item.is-drag-over {
  border-top: 2px solid var(--sb-accent);
}

.sb-entry-title {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.sb-entry-pages-pill {
  font-size: 10px;
  opacity: 0.65;
  padding: 1px 5px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.07);
}

/* Content Stage */
.sb-stage {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
}

.sb-entry-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 7px 12px;
  border-bottom: 1px solid var(--sb-border);
  background: rgba(0, 0, 0, 0.1);
  flex-shrink: 0;
}

.sb-entry-bar-left {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  flex: 1;
}

.sb-entry-title-input {
  background: transparent;
  border: 1px solid transparent;
  color: var(--sb-text);
  font-size: 14px;
  font-weight: 600;
  padding: 2px 6px;
  border-radius: 6px;
  min-width: 0;
  flex: 1;
}

.sb-entry-title-input:hover,
.sb-entry-title-input:focus {
  background: rgba(255, 255, 255, 0.06);
  border-color: var(--sb-border);
  outline: none;
}

.sb-page-viewport {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 14px 16px;
  perspective: 900px;
}

/* Page-turn animations */
.sb-page-surface {
  min-height: 100%;
  font-size: calc(14px * var(--sb-font-scale));
  line-height: 1.62;
  transform-origin: left center;
}

.sb-page-surface.sb-anim-flip {
  animation: sbFlipIn var(--sb-anim-ms) ease-out;
}
.sb-page-surface.sb-anim-fade {
  animation: sbFadeIn var(--sb-anim-ms) ease-out;
}
.sb-page-surface.sb-anim-slide {
  animation: sbSlideIn var(--sb-anim-ms) ease-out;
}

@keyframes sbFlipIn {
  from { opacity: 0.25; transform: rotateY(-18deg) scale(0.985); }
  to { opacity: 1; transform: rotateY(0deg) scale(1); }
}

@keyframes sbFadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes sbSlideIn {
  from { opacity: 0; transform: translateX(18px); }
  to { opacity: 1; transform: translateX(0); }
}

/* Markdown Typography */
.sb-markdown h1,
.sb-markdown h2,
.sb-markdown h3,
.sb-markdown h4 {
  margin: 0.9em 0 0.45em;
  line-height: 1.3;
  font-weight: 650;
  color: var(--sb-text);
}

.sb-markdown > :first-child {
  margin-top: 0;
}

.sb-markdown h1 { font-size: 1.45em; border-bottom: 1px solid var(--sb-border); padding-bottom: 0.25em; }
.sb-markdown h2 { font-size: 1.22em; }
.sb-markdown h3 { font-size: 1.08em; }

.sb-markdown p { margin: 0 0 0.75em; }
.sb-markdown ul,
.sb-markdown ol { margin: 0 0 0.8em; padding-left: 1.4em; }
.sb-markdown li { margin: 0.22em 0; }

.sb-markdown .sb-task-item {
  list-style: none;
  margin-left: -1.1em;
}

.sb-markdown .sb-task-item label {
  display: inline-flex;
  align-items: flex-start;
  gap: 8px;
  cursor: pointer;
}

.sb-markdown .sb-task-item.is-checked span {
  text-decoration: line-through;
  opacity: 0.65;
}

.sb-markdown blockquote {
  margin: 0.75em 0;
  padding: 8px 12px;
  border-left: 3px solid var(--sb-accent);
  background: rgba(255, 255, 255, 0.04);
  border-radius: 0 8px 8px 0;
  color: var(--sb-text-muted);
}

.sb-markdown code {
  font-family: var(--font-mono, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace);
  font-size: 0.88em;
  padding: 1px 5px;
  border-radius: 5px;
  background: rgba(255, 255, 255, 0.08);
}

.sb-markdown .sb-md-pre {
  padding: 10px 12px;
  border-radius: 8px;
  background: rgba(0, 0, 0, 0.35);
  border: 1px solid var(--sb-border);
  overflow-x: auto;
  margin: 0.75em 0;
}

.sb-markdown .sb-md-pre code {
  background: transparent;
  padding: 0;
}

.sb-markdown hr {
  border: none;
  border-top: 1px solid var(--sb-border);
  margin: 1em 0;
}

.sb-markdown a {
  color: var(--sb-accent);
  text-decoration: underline;
}

.sb-markdown .sb-md-img {
  max-width: 100%;
  border-radius: 8px;
  margin: 6px 0;
}

.sb-markdown .sb-md-table-wrap {
  overflow-x: auto;
  margin: 0.75em 0;
}

.sb-markdown table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.92em;
}

.sb-markdown th,
.sb-markdown td {
  border: 1px solid var(--sb-border);
  padding: 6px 8px;
  text-align: left;
}

.sb-markdown th {
  background: rgba(255, 255, 255, 0.06);
}

/* Editor */
.sb-editor-wrap {
  display: flex;
  flex-direction: column;
  gap: 8px;
  height: 100%;
}

.sb-editor-toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.sb-editor-textarea {
  flex: 1;
  min-height: 220px;
  resize: none;
  font-family: var(--font-mono, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace);
  font-size: calc(13px * var(--sb-font-scale));
  line-height: 1.55;
  padding: 10px 12px;
}

/* Footer */
.sb-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 7px 12px;
  border-top: 1px solid var(--sb-border);
  background: rgba(0, 0, 0, 0.22);
  flex-shrink: 0;
  font-size: 12px;
}

.sb-footer-group {
  display: flex;
  align-items: center;
  gap: 6px;
}

.sb-page-indicator {
  color: var(--sb-text-muted);
  font-variant-numeric: tabular-nums;
  padding: 0 4px;
}

/* Resize handle */
.sb-resize-handle {
  position: absolute;
  right: 2px;
  bottom: 2px;
  width: 16px;
  height: 16px;
  cursor: nwse-resize;
  z-index: 4;
  opacity: 0.45;
  background: linear-gradient(135deg, transparent 50%, var(--sb-text-muted) 50%, transparent 62%, var(--sb-text-muted) 62%, transparent 74%, var(--sb-text-muted) 74%);
  border-bottom-right-radius: var(--sb-radius);
}

.sb-resize-handle:hover {
  opacity: 0.9;
}

/* Book Settings Overlay Panel */
.sb-book-settings {
  position: absolute;
  inset: 44px 0 0 0;
  z-index: 6;
  background: color-mix(in srgb, var(--sb-bg-elevated) 95%, transparent);
  backdrop-filter: blur(14px);
  padding: 14px 16px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.sb-field {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.sb-field-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.sb-label {
  font-size: 12px;
  font-weight: 600;
  color: var(--sb-text-muted);
}

.sb-icon-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(32px, 1fr));
  gap: 5px;
}

/* ---------- Drawer Tab Layout ---------- */

.sb-drawer {
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 0;
  padding: 12px;
  gap: 12px;
  overflow-y: auto;
}

.sb-drawer-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.sb-drawer-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 15px;
  font-weight: 650;
}

.sb-context-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 6px;
  padding: 8px 10px;
  border-radius: 10px;
  border: 1px solid var(--sb-border);
  background: rgba(255, 255, 255, 0.03);
  font-size: 11.5px;
  color: var(--sb-text-muted);
}

.sb-tabs {
  display: flex;
  gap: 4px;
  padding: 3px;
  border-radius: 10px;
  background: rgba(0, 0, 0, 0.22);
  border: 1px solid var(--sb-border);
}

.sb-tab-btn {
  flex: 1;
  border: none;
  background: transparent;
  color: var(--sb-text-muted);
  padding: 6px 8px;
  border-radius: 7px;
  font-size: 12px;
  font-weight: 550;
  cursor: pointer;
}

.sb-tab-btn.is-active {
  background: var(--sb-accent-soft);
  color: var(--sb-text);
}

.sb-filter-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}

.sb-book-cards {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.sb-book-card {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 10px 12px;
  border-radius: 12px;
  border: 1px solid var(--sb-border);
  background: rgba(255, 255, 255, 0.035);
  transition: border-color 140ms ease, background 140ms ease;
}

.sb-book-card:hover {
  border-color: color-mix(in srgb, var(--sb-accent) 45%, var(--sb-border));
  background: rgba(255, 255, 255, 0.055);
}

.sb-book-card.is-out-of-scope {
  opacity: 0.72;
}

.sb-book-card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.sb-book-card-meta {
  font-size: 11.5px;
  color: var(--sb-text-muted);
}

.sb-book-card-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.sb-empty {
  padding: 24px 14px;
  text-align: center;
  border-radius: 12px;
  border: 1px dashed var(--sb-border);
  color: var(--sb-text-muted);
  font-size: 12.5px;
}

.sb-settings-section {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 12px;
  border-radius: 12px;
  border: 1px solid var(--sb-border);
  background: rgba(255, 255, 255, 0.03);
}

.sb-hint {
  font-size: 11px;
  color: var(--sb-text-muted);
  line-height: 1.4;
}

/* ---------- Floating Launcher Orb Widget ---------- */

.sb-launcher {
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  border: 1px solid color-mix(in srgb, var(--sb-accent, #a78bfa) 48%, rgba(255, 255, 255, 0.2));
  background: color-mix(in srgb, var(--surface-primary, #13121c) 84%, transparent);
  backdrop-filter: blur(14px) saturate(1.3);
  -webkit-backdrop-filter: blur(14px) saturate(1.3);
  color: var(--text-primary, #f3f1fb);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  overflow: hidden;
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.14);
  transition: transform 140ms ease, border-color 140ms ease, box-shadow 140ms ease;
  padding: 0;
  user-select: none;
}

.sb-launcher.is-custom-icon {
  background: transparent;
}

.sb-launcher.is-decorated {
  overflow: visible;
}

.sb-launcher:hover {
  transform: scale(1.06);
  border-color: var(--accent, var(--primary, #a78bfa));
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.5), 0 0 14px color-mix(in srgb, var(--accent, #a78bfa) 38%, transparent);
}

.sb-launcher.is-open {
  border-color: var(--accent, var(--primary, #a78bfa));
  background: color-mix(in srgb, var(--accent, #a78bfa) 28%, var(--surface-primary, #13121c));
}

.sb-launcher.is-custom-icon.is-open {
  box-shadow: 0 0 0 2px var(--accent, var(--primary, #a78bfa)), 0 10px 26px rgba(0, 0, 0, 0.45);
}

.sb-launcher-media {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: inherit;
  pointer-events: none;
}

.sb-launcher-decor {
  position: absolute;
  inset-inline-start: var(--custom-avatar-avatar-decoration-border-position, calc((1 - var(--decoration-to-avatar-ratio, 1.2)) / 2 * 100%));
  inset-block-start: var(--custom-avatar-avatar-decoration-border-position, calc((1 - var(--decoration-to-avatar-ratio, 1.2)) / 2 * 100%));
  width: calc(var(--decoration-to-avatar-ratio, 1.2) * 100%);
  height: calc(var(--decoration-to-avatar-ratio, 1.2) * 100%);
  object-fit: contain;
  pointer-events: none;
  z-index: 2;
}

.sb-launcher-badge {
  position: absolute;
  top: -3px;
  right: -3px;
  min-width: 18px;
  height: 18px;
  padding: 0 5px;
  border-radius: 999px;
  background: var(--accent, var(--primary, #a78bfa));
  color: #0e0b16;
  font-size: 10.5px;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.4);
  pointer-events: none;
  z-index: 3;
}

@media (max-width: 560px) {
  .sb-sidebar {
    position: absolute;
    inset: 0 auto 0 0;
    z-index: 5;
    width: 220px;
    background: color-mix(in srgb, var(--sb-bg-elevated) 96%, transparent);
    box-shadow: 8px 0 28px rgba(0, 0, 0, 0.45);
  }
}
`;

// src/frontend.ts
var GUIDE_MARKDOWN = `# Spell Book

Spell Book is a glassmorphism Markdown notepad built natively for Lumiverse.

## Book Scopes
- **Global**: Available everywhere, including the home screen and every chat.
- **Character**: Bound to the active character. Automatically hides when you switch to a different character and reappears when you return.
- **Chat**: Bound to the active chat session. Automatically hides when you switch chats.

## Floating Windows & Desktop Pop-Outs
- You can float up to **4 books** simultaneously over Lumiverse.
- On **Lumiverse Desktop**, any floating Spell Book can be sent to a native OS pop-out window. Edits stay live-synced across all open views.
- Prefer mobile or single-pane reading? Click **Read Here** on any book card in the Drawer tab to read and edit inline.
`;
function matchesShortcut(ev, shortcut) {
  const parts = shortcut.toLowerCase().split("+").map((p) => p.trim()).filter(Boolean);
  if (parts.length === 0)
    return false;
  const key = parts[parts.length - 1];
  const needCtrl = parts.includes("ctrl") || parts.includes("control");
  const needAlt = parts.includes("alt");
  const needShift = parts.includes("shift");
  const needMeta = parts.includes("meta") || parts.includes("cmd");
  return ev.ctrlKey === needCtrl && ev.altKey === needAlt && ev.shiftKey === needShift && ev.metaKey === needMeta && ev.key.toLowerCase() === key;
}
function isEditableTarget(target) {
  if (!(target instanceof HTMLElement))
    return false;
  const tag = target.tagName;
  return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || target.isContentEditable;
}
function setup(ctx) {
  const removeStyle = ctx.dom.addStyle(SPELL_BOOK_STYLES);
  const store = new SpellBookStore(ctx);
  const floatManager = new FloatWidgetManager(ctx, store);
  const drawerTab = ctx.ui.registerDrawerTab({
    id: "spell_book",
    title: "Spell Book",
    shortName: "Spells",
    headerTitle: "Spell Book",
    description: "Floating glassmorphism Markdown books scoped to Global, Character, or Chat.",
    keywords: ["spell", "book", "grimoire", "notes", "notepad", "markdown", "journal", "lore"],
    iconSvg: DRAWER_ICON_SVG,
    guide: {
      title: "Spell Book Guide",
      markdown: GUIDE_MARKDOWN
    }
  });
  const drawerView = new SpellBookDrawerView({
    root: drawerTab.root,
    store,
    canFloatWidgets: () => floatManager.canFloat()
  });
  const unsubBadge = store.subscribe(() => {
    const count = store.getVisibleFloatingBooks().length;
    drawerTab.setBadge(count > 0 ? String(count) : null);
  });
  const onKeyDown = (ev) => {
    if (isEditableTarget(ev.target))
      return;
    const activeCtx = store.getActiveContext();
    for (const book of store.getState().books) {
      if (!book.shortcut || !isBookInScope(book, activeCtx))
        continue;
      if (matchesShortcut(ev, book.shortcut)) {
        ev.preventDefault();
        store.setBookOpen(book.id, !book.windowState.isOpen);
        return;
      }
    }
  };
  if (typeof window !== "undefined") {
    window.addEventListener("keydown", onKeyDown);
  }
  let tornDown = false;
  const cleanup = () => {
    if (tornDown)
      return;
    tornDown = true;
    if (typeof window !== "undefined") {
      window.removeEventListener("keydown", onKeyDown);
    }
    unsubBadge();
    unsubLogout();
    drawerView.destroy();
    floatManager.destroy();
    store.destroy();
    try {
      drawerTab.destroy();
    } catch {}
    removeStyle();
  };
  const unsubLogout = ctx.events.on("USER_LOGGED_OUT", () => {
    cleanup();
  });
  store.start();
  return cleanup;
}
export {
  setup
};
