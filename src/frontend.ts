import type { SpindleFrontendContext, SpindleFrontendTeardown } from "lumiverse-spindle-types";
import { DRAWER_ICON_SVG } from "./shared/icons.js";
import { isBookInScope } from "./shared/scope.js";
import { SpellBookDrawerView } from "./ui/drawer-view.js";
import { FloatWidgetManager } from "./ui/float-manager.js";
import { SpellBookStore } from "./ui/store.js";
import { SPELL_BOOK_STYLES } from "./ui/styles.js";

const GUIDE_MARKDOWN = `# Spell Book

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

function matchesShortcut(ev: KeyboardEvent, shortcut: string): boolean {
  const parts = shortcut
    .toLowerCase()
    .split("+")
    .map((p) => p.trim())
    .filter(Boolean);
  if (parts.length === 0) return false;

  const key = parts[parts.length - 1];
  const needCtrl = parts.includes("ctrl") || parts.includes("control");
  const needAlt = parts.includes("alt");
  const needShift = parts.includes("shift");
  const needMeta = parts.includes("meta") || parts.includes("cmd");

  return (
    ev.ctrlKey === needCtrl &&
    ev.altKey === needAlt &&
    ev.shiftKey === needShift &&
    ev.metaKey === needMeta &&
    ev.key.toLowerCase() === key
  );
}

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || target.isContentEditable;
}

export function setup(ctx: SpindleFrontendContext): SpindleFrontendTeardown {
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
      markdown: GUIDE_MARKDOWN,
    },
  });

  const drawerView = new SpellBookDrawerView({
    root: drawerTab.root,
    store,
    canFloatWidgets: () => floatManager.canFloat(),
  });

  const unsubBadge = store.subscribe(() => {
    const count = store.getVisibleFloatingBooks().length;
    drawerTab.setBadge(count > 0 ? String(count) : null);
  });

  const onKeyDown = (ev: KeyboardEvent) => {
    if (isEditableTarget(ev.target)) return;
    const activeCtx = store.getActiveContext();
    for (const book of store.getState().books) {
      if (!book.shortcut || !isBookInScope(book, activeCtx)) continue;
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
    if (tornDown) return;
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
    } catch {
      // Host may have already cleaned up the drawer tab
    }
    removeStyle();
  };

  const unsubLogout = ctx.events.on("USER_LOGGED_OUT", () => {
    cleanup();
  });

  store.start();

  return cleanup;
}
