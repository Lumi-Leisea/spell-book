import type { SpindleFloatWidgetHandle, SpindleFrontendContext } from "lumiverse-spindle-types";
import { renderIconSvg } from "../shared/icons.js";
import type { SpellBook } from "../shared/types.js";
import { SpellBookView } from "./book-view.js";
import type { SpellBookStore } from "./store.js";

interface ManagedFloat {
  bookId: string;
  handle: SpindleFloatWidgetHandle;
  view: SpellBookView;
  unsubDragEnd: () => void;
}

interface ManagedLauncher {
  handle: SpindleFloatWidgetHandle;
  unsubDragEnd: () => void;
}

export class FloatWidgetManager {
  private readonly active = new Map<string, ManagedFloat>();
  private launcher: ManagedLauncher | null = null;
  private unsubStore: (() => void) | null = null;
  private floatPermissionAvailable = true;
  private destroyed = false;

  constructor(
    private readonly ctx: SpindleFrontendContext,
    private readonly store: SpellBookStore,
  ) {
    this.floatPermissionAvailable = typeof ctx.ui?.createFloatWidget === "function";
    this.unsubStore = store.subscribe(() => this.sync());
    this.sync();
  }

  canFloat(): boolean {
    return this.floatPermissionAvailable;
  }

  sync(): void {
    if (this.destroyed || !this.floatPermissionAvailable) return;

    const settings = this.store.getState().settings;
    const desiredBooks = this.store.getVisibleFloatingBooks();
    const desiredIds = new Set(desiredBooks.map((b) => b.id));

    // 1. Maintain the floating launcher orb at registration index 0 when enabled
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

    if (!this.floatPermissionAvailable) return;

    // 2. Destroy widgets for books that were closed or are now out of scope
    for (const [bookId, managed] of this.active.entries()) {
      if (!desiredIds.has(bookId)) {
        this.destroyManaged(bookId, managed);
      }
    }

    // 3. Mount or update widgets for in-scope open books in deterministic order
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

  private mountLauncher(): void {
    const settings = this.store.getState().settings;
    let handle: SpindleFloatWidgetHandle;

    try {
      handle = this.ctx.ui.createFloatWidget({
        width: 48,
        height: 48,
        initialPosition: { x: settings.launcherX, y: settings.launcherY },
        snapToEdge: settings.snapToEdge,
        tooltip: "Open Spell Book",
        chromeless: true,
      });
    } catch {
      this.floatPermissionAvailable = false;
      return;
    }

    handle.root.style.width = "48px";
    handle.root.style.height = "48px";

    const unsubDragEnd = handle.onDragEnd((pos) => {
      if (this.destroyed) return;
      this.store.updateSettings({
        launcherX: Math.round(pos.x),
        launcherY: Math.round(pos.y),
      });
    });

    this.launcher = { handle, unsubDragEnd };
  }

  private renderLauncher(openCount: number): void {
    if (!this.launcher) return;
    const root = this.launcher.handle.root;
    const title =
      openCount > 0
        ? `Spell Book (${openCount} open — click to hide)`
        : "Open Spell Book";

    root.innerHTML = `
      <button type="button" class="sb-launcher${openCount > 0 ? " is-open" : ""}" title="${title}" aria-label="${title}">
        ${renderIconSvg("wizard-hat", 22)}
        ${openCount > 0 ? `<span class="sb-launcher-badge">${openCount}</span>` : ""}
      </button>
    `;

    const btn = root.querySelector<HTMLButtonElement>(".sb-launcher");
    if (!btn) return;

    let downX = 0;
    let downY = 0;
    btn.addEventListener("pointerdown", (ev) => {
      downX = ev.clientX;
      downY = ev.clientY;
    });
    btn.addEventListener("click", (ev) => {
      const moved = Math.hypot(ev.clientX - downX, ev.clientY - downY);
      if (moved > 6) return;
      ev.stopPropagation();
      this.store.toggleQuickOpen();
    });
  }

  private destroyLauncher(): void {
    if (!this.launcher) return;
    this.launcher.unsubDragEnd();
    try {
      this.launcher.handle.destroy();
    } catch {
      // Already cleaned up by host
    }
    this.launcher = null;
  }

  private mountBook(book: SpellBook): void {
    const settings = this.store.getState().settings;
    let handle: SpindleFloatWidgetHandle;

    try {
      handle = this.ctx.ui.createFloatWidget({
        width: book.windowState.width,
        height: book.windowState.height,
        initialPosition: { x: book.windowState.x, y: book.windowState.y },
        snapToEdge: settings.snapToEdge,
        tooltip: book.name,
        chromeless: true,
        touchScrollMode: settings.touchScrollMode,
      });
    } catch {
      // Permission ui_panels may be revoked or unavailable on this host
      this.floatPermissionAvailable = false;
      return;
    }

    handle.root.style.width = "100%";
    handle.root.style.height = "100%";

    const unsubDragEnd = handle.onDragEnd((pos) => {
      if (this.destroyed) return;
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
        // Swap this floating slot to the chosen book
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
      isFullscreen: () =>
        typeof handle.isFullscreen === "function" ? handle.isFullscreen() : false,
    });

    this.active.set(book.id, {
      bookId: book.id,
      handle,
      view,
      unsubDragEnd,
    });
  }

  private destroyManaged(bookId: string, managed: ManagedFloat): void {
    managed.unsubDragEnd();
    managed.view.destroy();
    try {
      managed.handle.destroy();
    } catch {
      // Widget may already have been destroyed by host permission revocation
    }
    this.active.delete(bookId);
  }

  destroy(): void {
    this.destroyed = true;
    this.unsubStore?.();
    this.unsubStore = null;
    this.destroyLauncher();
    for (const [bookId, managed] of Array.from(this.active.entries())) {
      this.destroyManaged(bookId, managed);
    }
  }
}
