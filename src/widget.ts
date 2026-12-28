import type {
  SpindleFloatWidgetHandle,
  SpindleFrontendContext,
  SpindleFrontendTeardown,
  SpindleFrontendWidgetTarget,
} from "lumiverse-spindle-types";
import { SpellBookView } from "./ui/book-view.js";
import { SpellBookStore } from "./ui/store.js";
import { SPELL_BOOK_STYLES } from "./ui/styles.js";

/**
 * Lightweight Lumiverse Desktop native pop-out entry point.
 * Registers floating widgets in the exact same visible index order as setup()
 * so `target.index` resolves to the right open Spell Book.
 */
export function setupWidget(
  ctx: SpindleFrontendContext,
  target: SpindleFrontendWidgetTarget,
): SpindleFrontendTeardown {
  const removeStyle = ctx.dom.addStyle(SPELL_BOOK_STYLES);
  const store = new SpellBookStore(ctx);

  // Preserve exact widget registration order so target.index matches setup()
  const handles: SpindleFloatWidgetHandle[] = [];
  for (let i = 0; i <= target.index; i++) {
    const isTarget = i === target.index;
    const handle = ctx.ui.createFloatWidget({
      width: isTarget ? target.width : 160,
      height: isTarget ? target.height : 100,
      chromeless: isTarget ? target.chromeless : true,
      tooltip: isTarget ? target.title : undefined,
    });
    if (!isTarget) {
      handle.setVisible(false);
    }
    handles.push(handle);
  }

  const targetHandle = handles[target.index];
  targetHandle.root.style.width = "100%";
  targetHandle.root.style.height = "100%";

  let view: SpellBookView | null = null;
  let boundBookId: string | null = null;

  const resolveAndBind = () => {
    if (!store.isLoaded()) return;
    const state = store.getState();
    const visible = store.getVisibleFloatingBooks();
    // When the floating launcher orb is enabled, it occupies widget index 0
    const bookIndex = state.settings.showFloatingLauncher
      ? Math.max(0, target.index - 1)
      : target.index;
    const chosen = visible[bookIndex] ?? visible[0] ?? state.books[0] ?? null;

    if (!chosen) {
      targetHandle.root.innerHTML = `<div class="sb-root sb-mode-popout"><div class="sb-empty">No Spell Book available.</div></div>`;
      return;
    }

    if (!view) {
      boundBookId = chosen.id;
      view = new SpellBookView({
        container: targetHandle.root,
        store,
        bookId: chosen.id,
        mode: "popout",
        onSelectBook: (nextId) => {
          boundBookId = nextId;
          view?.setBookId(nextId);
        },
        onResize: (width, height) => {
          targetHandle.setSize(width, height);
        },
      });
    } else if (boundBookId && !store.getBook(boundBookId)) {
      boundBookId = chosen.id;
      view.setBookId(chosen.id);
    }
  };

  const unsubStore = store.subscribe(resolveAndBind);

  let tornDown = false;
  const cleanup = () => {
    if (tornDown) return;
    tornDown = true;
    unsubStore();
    unsubLogout();
    view?.destroy();
    view = null;
    store.destroy();
    for (const handle of handles) {
      try {
        handle.destroy();
      } catch {
        // Already cleaned up by host
      }
    }
    removeStyle();
  };

  const unsubLogout = ctx.events.on("USER_LOGGED_OUT", () => {
    cleanup();
  });

  store.start();

  return cleanup;
}
