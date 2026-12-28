export const SPELL_BOOK_STYLES = /* css */ `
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
