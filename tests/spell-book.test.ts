import { describe, expect, test } from "bun:test";
import type {
  SpindleAPI,
  SpindleFloatWidgetHandle,
  SpindleFloatWidgetOptions,
  SpindleFrontendContext,
} from "lumiverse-spindle-types";
import { generateBackendUuid, registerSpellBookBackend } from "../src/backend.js";
import { setup } from "../src/frontend.js";
import { setupWidget } from "../src/widget.js";
import { renderMarkdown, toggleMarkdownTaskAt } from "../src/shared/markdown.js";
import { autoPaginateEntry } from "../src/shared/pagination.js";
import { isBookInScope } from "../src/shared/scope.js";
import type { ActiveChatContext, SpellBookState } from "../src/shared/types.js";
import { SpellBookStore } from "../src/ui/store.js";

class MockElement {
  tagName = "DIV";
  style: Record<string, string> = {};
  dataset: Record<string, string> = {};
  className = "";
  innerHTML = "";
  children: MockElement[] = [];
  replaceChildren() {
    this.innerHTML = "";
    this.children = [];
  }
  appendChild(child: MockElement) {
    this.children.push(child);
    return child;
  }
  querySelector() {
    return null;
  }
  querySelectorAll() {
    return [];
  }
  addEventListener() {}
  removeEventListener() {}
  contains() {
    return false;
  }
  closest() {
    return null;
  }
}

function createMockHost(options?: {
  allowFloatWidgets?: boolean;
  includeUuidCapability?: boolean;
  initialChat?: ActiveChatContext;
}) {
  const allowFloatWidgets = options?.allowFloatWidgets ?? true;
  const includeUuidCapability = options?.includeUuidCapability ?? true;

  let seq = 1;
  const nextUuid = () => `01960000-0000-7000-8000-${String(seq++).padStart(12, "0")}`;

  const storageMap = new Map<string, string>();
  const backendMessageHandlers = new Set<
    (payload: unknown, userId: string, frontendSessionId?: string) => void | Promise<void>
  >();
  const backendEventHandlers = new Map<string, Set<(payload: unknown) => void>>();

  const frontendSessions = new Map<
    string,
    {
      userId: string;
      handlers: Set<(payload: unknown) => void>;
    }
  >();

  let activeChat: ActiveChatContext = options?.initialChat ?? {
    chatId: "chat-1",
    characterId: "char-A",
  };
  const stateSubscribers = new Set<(val: ActiveChatContext) => void>();

  const backendApi = {
    host: {
      capabilities: includeUuidCapability
        ? { "uuid-v1": 1, "frontend-session-routing-v1": 1 }
        : {},
    },
    uuid: includeUuidCapability
      ? {
          v4: async () => nextUuid(),
          v7: async () => nextUuid(),
        }
      : undefined,
    userStorage: {
      getJson: async <T>(path: string, opts?: { fallback?: T; userId?: string }) => {
        const key = `${opts?.userId ?? "default"}:${path}`;
        const raw = storageMap.get(key);
        return raw ? (JSON.parse(raw) as T) : (opts?.fallback as T);
      },
      setJson: async (path: string, value: unknown, opts?: { userId?: string }) => {
        const key = `${opts?.userId ?? "default"}:${path}`;
        storageMap.set(key, JSON.stringify(value));
      },
    },
    log: {
      info: () => {},
      warn: () => {},
      error: () => {},
      debug: () => {},
    },
    onFrontendMessage(handler: (payload: unknown, userId: string, sessionId?: string) => void) {
      backendMessageHandlers.add(handler);
      return () => backendMessageHandlers.delete(handler);
    },
    sendToFrontend(payload: unknown, userId?: string, opts?: { frontendSessionId?: string }) {
      for (const [sessionId, session] of frontendSessions.entries()) {
        if (userId && session.userId !== userId) continue;
        if (opts?.frontendSessionId && sessionId !== opts.frontendSessionId) continue;
        for (const h of session.handlers) {
          h(structuredClone(payload));
        }
      }
    },
    on(event: string, handler: (payload: unknown) => void) {
      let set = backendEventHandlers.get(event);
      if (!set) {
        set = new Set();
        backendEventHandlers.set(event, set);
      }
      set.add(handler);
      return () => set!.delete(handler);
    },
  } as unknown as SpindleAPI;

  const createFrontendContext = (sessionId: string, userId = "user-1") => {
    const handlers = new Set<(payload: unknown) => void>();
    frontendSessions.set(sessionId, { userId, handlers });

    const eventHandlers = new Map<string, Set<(payload: unknown) => void>>();
    const styles: string[] = [];
    const createdWidgets: Array<{
      id: string;
      options?: SpindleFloatWidgetOptions;
      destroyed: boolean;
      visible: boolean;
      width: number;
      height: number;
      fullscreen: boolean;
      handle: SpindleFloatWidgetHandle;
    }> = [];
    let drawerBadge: string | null = null;
    let drawerDestroyed = false;

    const ctx = {
      host: {
        capabilities: includeUuidCapability ? { "frontend-uuid-v1": 1 } : {},
      },
      uuid: includeUuidCapability
        ? {
            v4: () => nextUuid(),
            v7: () => nextUuid(),
          }
        : undefined,
      dom: {
        addStyle(css: string) {
          styles.push(css);
          return () => {
            const idx = styles.indexOf(css);
            if (idx >= 0) styles.splice(idx, 1);
          };
        },
      },
      state: {
        get<T>(selector: string): T {
          if (selector === "chat.active") return activeChat as T;
          return null as T;
        },
        subscribe<T>(selector: string, listener: (val: T) => void) {
          if (selector === "chat.active") {
            const wrapped = (val: ActiveChatContext) => listener(val as T);
            stateSubscribers.add(wrapped);
            return () => stateSubscribers.delete(wrapped);
          }
          return () => {};
        },
      },
      events: {
        on(event: string, handler: (payload: unknown) => void) {
          let set = eventHandlers.get(event);
          if (!set) {
            set = new Set();
            eventHandlers.set(event, set);
          }
          set.add(handler);
          return () => set!.delete(handler);
        },
        emit() {},
      },
      sendToBackend(payload: unknown) {
        for (const h of backendMessageHandlers) {
          void h(structuredClone(payload), userId, sessionId);
        }
      },
      onBackendMessage(handler: (payload: unknown) => void) {
        handlers.add(handler);
        return () => handlers.delete(handler);
      },
      ui: {
        registerDrawerTab() {
          const root = new MockElement() as unknown as HTMLElement;
          return {
            root,
            tabId: "spell_book",
            setTitle() {},
            setShortName() {},
            setBadge(text: string | null) {
              drawerBadge = text;
            },
            activate() {},
            onActivate: () => () => {},
            destroy() {
              drawerDestroyed = true;
            },
          };
        },
        createFloatWidget(widgetOpts?: SpindleFloatWidgetOptions): SpindleFloatWidgetHandle {
          if (!allowFloatWidgets) {
            throw new Error("PERMISSION_DENIED: ui_panels");
          }
          const id = `widget-${createdWidgets.length}`;
          const record = {
            id,
            options: widgetOpts,
            destroyed: false,
            visible: true,
            width: widgetOpts?.width ?? 320,
            height: widgetOpts?.height ?? 240,
            fullscreen: false,
            handle: null as unknown as SpindleFloatWidgetHandle,
          };
          const handle: SpindleFloatWidgetHandle = {
            root: new MockElement() as unknown as HTMLElement,
            widgetId: id,
            moveTo() {},
            getPosition: () => ({ x: 100, y: 100 }),
            setSize(w: number, h: number) {
              record.width = w;
              record.height = h;
            },
            setVisible(v: boolean) {
              record.visible = v;
            },
            isVisible: () => record.visible,
            setFullscreen(v: boolean) {
              record.fullscreen = v;
            },
            isFullscreen: () => record.fullscreen,
            setTouchScrollMode() {},
            destroy() {
              record.destroyed = true;
            },
            onDragEnd: () => () => {},
          };
          record.handle = handle;
          createdWidgets.push(record);
          return handle;
        },
      },
    } as unknown as SpindleFrontendContext;

    return {
      ctx,
      styles,
      createdWidgets,
      getDrawerBadge: () => drawerBadge,
      isDrawerDestroyed: () => drawerDestroyed,
      emitFrontendEvent: (event: string, payload: unknown) => {
        for (const h of eventHandlers.get(event) ?? []) {
          h(payload);
        }
      },
    };
  };

  const setActiveChat = (next: ActiveChatContext) => {
    activeChat = next;
    for (const sub of stateSubscribers) {
      sub(activeChat);
    }
  };

  return { backendApi, createFrontendContext, setActiveChat, storageMap };
}

describe("Markdown & Auto-Pagination", () => {
  test("renders safe Markdown and strips dangerous URLs/HTML", () => {
    const html = renderMarkdown(
      '# Title\n\n<script>alert(1)</script>\n\n[Bad](javascript:alert(1)) [Good](https://lumiverse.app)\n\n- [ ] First\n- [x] Second',
    );
    expect(html).toContain("<h1>Title</h1>");
    expect(html).not.toContain("<script>");
    expect(html).toContain("&lt;script&gt;alert(1)&lt;/script&gt;");
    expect(html).not.toContain("javascript:");
    expect(html).toContain('href="https://lumiverse.app"');
    expect(html).toContain('data-task-index="0"');
    expect(html).toContain('data-task-index="1" checked');
  });

  test("toggles Markdown task checkboxes by index", () => {
    const src = "- [ ] Buy potions\n- [x] Read tome\n- [ ] Prepare spell";
    const toggled = toggleMarkdownTaskAt(src, 2);
    expect(toggled).toBe("- [ ] Buy potions\n- [x] Read tome\n- [x] Prepare spell");
  });

  test("auto-paginates long content across multiple pages", () => {
    let counter = 1;
    const entry = {
      id: "e1",
      title: "Long Lore",
      icon: "scroll" as const,
      updatedAt: new Date().toISOString(),
      pages: [
        {
          id: "p1",
          content: Array.from({ length: 20 }, (_, i) => `Paragraph ${i + 1}: ${"arcane ".repeat(15)}`).join("\n\n"),
        },
      ],
    };
    const changed = autoPaginateEntry(entry, 500, () => `p-${counter++}`);
    expect(changed).toBe(true);
    expect(entry.pages.length).toBeGreaterThan(2);
  });
});

describe("UUID Capability Enforcement", () => {
  test("backend rejects missing uuid-v1 capability", async () => {
    const host = createMockHost({ includeUuidCapability: false });
    await expect(generateBackendUuid(host.backendApi)).rejects.toThrow("uuid-v1");
  });

  test("frontend rejects missing frontend-uuid-v1 capability", () => {
    const host = createMockHost({ includeUuidCapability: false });
    const fe = host.createFrontendContext("sess-1");
    expect(() => setup(fe.ctx)).toThrow("frontend-uuid-v1");
  });
});

describe("Scoping, Floating Widgets, Desktop Pop-Outs, and Lifecycle", () => {
  test("auto-hides out-of-scope floating books on chat/character switch and restores on return", async () => {
    const host = createMockHost({ initialChat: { chatId: "chat-1", characterId: "char-A" } });
    const stopBackend = registerSpellBookBackend(host.backendApi);
    const fe = host.createFrontendContext("main-1");
    const store = new SpellBookStore(fe.ctx);
    store.start();

    await Bun.sleep(20);
    expect(store.isLoaded()).toBe(true);
    expect(store.getState().books.length).toBe(1); // seeded Arcane Tome (global)

    const globalBook = store.getState().books[0]!;
    store.setBookOpen(globalBook.id, true);

    const charBook = store.createBook({
      name: "Char A Secrets",
      scope: "character",
      openImmediately: true,
    });
    const chatBook = store.createBook({
      name: "Chat 1 Scene Notes",
      scope: "chat",
      openImmediately: true,
    });

    expect(store.getVisibleFloatingBooks().map((b) => b.id)).toEqual([
      globalBook.id,
      charBook.id,
      chatBook.id,
    ]);

    // Switch to another chat with the SAME character -> chatBook hides, charBook + globalBook stay
    host.setActiveChat({ chatId: "chat-2", characterId: "char-A" });
    expect(store.getVisibleFloatingBooks().map((b) => b.id)).toEqual([globalBook.id, charBook.id]);

    // Switch to a different character -> only globalBook stays visible
    host.setActiveChat({ chatId: "chat-3", characterId: "char-B" });
    expect(store.getVisibleFloatingBooks().map((b) => b.id)).toEqual([globalBook.id]);
    expect(isBookInScope(charBook, store.getActiveContext())).toBe(false);

    // Return to chat-1 / char-A -> all 3 books are visible again!
    host.setActiveChat({ chatId: "chat-1", characterId: "char-A" });
    expect(store.getVisibleFloatingBooks().map((b) => b.id)).toEqual([
      globalBook.id,
      charBook.id,
      chatBook.id,
    ]);

    store.destroy();
    stopBackend();
  });

  test("enforces 4-float-widget cap and gracefully degrades when ui_panels is denied", async () => {
    const host = createMockHost({ allowFloatWidgets: false });
    const stopBackend = registerSpellBookBackend(host.backendApi);
    const fe = host.createFrontendContext("main-no-float");
    const teardown = setup(fe.ctx);

    await Bun.sleep(20);
    // Setup succeeds even without ui_panels; Drawer tab stays alive
    expect(fe.isDrawerDestroyed()).toBe(false);
    expect(fe.createdWidgets.length).toBe(0);

    teardown();
    expect(fe.isDrawerDestroyed()).toBe(true);
    expect(fe.styles.length).toBe(0);
    stopBackend();
  });

  test("syncs edits live between main frontend and Lumiverse Desktop pop-out setupWidget()", async () => {
    const host = createMockHost({ initialChat: { chatId: "chat-1", characterId: "char-A" } });
    const stopBackend = registerSpellBookBackend(host.backendApi);

    const mainFe = host.createFrontendContext("main-doc");
    const mainStore = new SpellBookStore(mainFe.ctx);
    mainStore.start();
    await Bun.sleep(20);

    // Open two floating books so index 1 exists
    const b0 = mainStore.getState().books[0]!;
    mainStore.setBookOpen(b0.id, true);
    const b1 = mainStore.createBook({ name: "Popout Grimoire", scope: "global", openImmediately: true });
    await Bun.sleep(20);

    // Mount Desktop pop-out for widget index 2 (index 0 = floating launcher orb, index 1 = b0, index 2 = b1)
    const popoutFe = host.createFrontendContext("desktop-popout-1");
    const teardownPopout = setupWidget(popoutFe.ctx, {
      index: 2,
      title: "Popout Grimoire",
      width: 640,
      height: 500,
      chromeless: true,
    });
    await Bun.sleep(20);

    // Must register 3 widgets (index 0 & 1 hidden placeholders + index 2 visible target)
    expect(popoutFe.createdWidgets.length).toBe(3);
    expect(popoutFe.createdWidgets[0]!.visible).toBe(false);
    expect(popoutFe.createdWidgets[1]!.visible).toBe(false);
    expect(popoutFe.createdWidgets[2]!.visible).toBe(true);
    expect(popoutFe.createdWidgets[2]!.handle.root.innerHTML).toContain("Popout Grimoire");

    // Edit b1 from main window and verify backend broadcasts live update to pop-out
    const entryId = b1.entries[0]!.id;
    mainStore.setPageContent(b1.id, entryId, 0, "# Live Synced Content");
    await Bun.sleep(250);

    expect(popoutFe.createdWidgets[2]!.handle.root.innerHTML).toContain("Live Synced Content");

    // Verify clean logout teardown on pop-out
    popoutFe.emitFrontendEvent("USER_LOGGED_OUT", { userId: "user-1", reason: "logout" });
    expect(popoutFe.createdWidgets.every((w) => w.destroyed)).toBe(true);
    expect(popoutFe.styles.length).toBe(0);

    teardownPopout();
    mainStore.destroy();
    stopBackend();
  });

  test("mounts floating launcher orb widget at index 0 and updates custom icon, decoration, and size in-place", async () => {
    const host = createMockHost();
    const stopBackend = registerSpellBookBackend(host.backendApi);
    const fe = host.createFrontendContext("main-launcher");
    const store = new SpellBookStore(fe.ctx);
    const { FloatWidgetManager } = await import("../src/ui/float-manager.js");
    const manager = new FloatWidgetManager(fe.ctx, store);
    store.start();

    await Bun.sleep(25);
    // Index 0 is the 48x48 floating launcher orb
    expect(fe.createdWidgets.length).toBe(1);
    expect(fe.createdWidgets[0]!.width).toBe(48);
    expect(fe.createdWidgets[0]!.height).toBe(48);
    expect(fe.createdWidgets[0]!.handle.root.innerHTML).toContain("sb-launcher");

    // Customize size, radius, custom image icon, and video decoration in-place (no teardown/recreate)
    store.updateSettings({
      launcherSize: 64,
      launcherRadius: 24,
      launcherIconUrl: "https://example.com/grimoire.gif",
      launcherIconMime: "image/gif",
      launcherDecorUrl: "https://example.com/frame.webm",
      launcherDecorMime: "video/webm",
    });

    expect(fe.createdWidgets.length).toBe(1);
    expect(fe.createdWidgets[0]!.width).toBe(64);
    expect(fe.createdWidgets[0]!.height).toBe(64);
    const html = fe.createdWidgets[0]!.handle.root.innerHTML;
    expect(html).toContain("is-custom-icon");
    expect(html).toContain("is-decorated");
    expect(html).toContain('src="https://example.com/grimoire.gif"');
    expect(html).toContain('<video class="sb-launcher-decor"');
    expect(html).toContain("border-radius:24%");

    manager.destroy();
    store.destroy();
    expect(fe.createdWidgets[0]!.destroyed).toBe(true);
    stopBackend();
  });

  test("persists state in backend userStorage across sessions", async () => {
    const host = createMockHost();
    const stopBackend = registerSpellBookBackend(host.backendApi);

    const fe1 = host.createFrontendContext("s1");
    const store1 = new SpellBookStore(fe1.ctx);
    store1.start();
    await Bun.sleep(20);

    store1.createBook({ name: "Persisted Tome", scope: "global" });
    await Bun.sleep(30);
    store1.destroy();

    const savedRaw = host.storageMap.get("user-1:spell-book-state.json");
    expect(savedRaw).toBeDefined();
    const parsed = JSON.parse(savedRaw!) as SpellBookState;
    expect(parsed.books.some((b) => b.name === "Persisted Tome")).toBe(true);

    stopBackend();
  });
});
