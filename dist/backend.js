// @bun
// src/shared/types.ts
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
var DRAWER_ICON_SVG = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICON_PATHS.book}</svg>`;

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
async function createSeedState(generateIdAsync) {
  const now = new Date().toISOString();
  const bookId = await generateIdAsync();
  const entry1Id = await generateIdAsync();
  const entry2Id = await generateIdAsync();
  const p1Id = await generateIdAsync();
  const p2Id = await generateIdAsync();
  const p3Id = await generateIdAsync();
  const win = createDefaultWindowState(0);
  win.activeEntryId = entry1Id;
  return {
    schemaVersion: 1,
    books: [
      {
        id: bookId,
        name: "Arcane Tome",
        icon: "wizard-hat",
        scope: "global",
        scopeTargetId: null,
        scopeTargetLabel: null,
        backgroundUrl: null,
        backgroundBlur: 4,
        backgroundOpacity: 0.25,
        accentColor: null,
        shortcut: null,
        entries: [
          {
            id: entry1Id,
            title: "Welcome",
            icon: "sparkles",
            updatedAt: now,
            pages: [
              {
                id: p1Id,
                content: [
                  "# Welcome to Spell Book",
                  "",
                  "A glassmorphism Markdown grimoire built natively for **Lumiverse**.",
                  "",
                  "## Quick Tips",
                  "- **Scope every book** to **Global**, the active **Character**, or the active **Chat**.",
                  "- **Auto-scoping**: Floating books tied to another chat or character automatically tuck away when you switch, and return when you come back.",
                  "- **Double-click** any page (or click **Edit**) to write in Markdown, then click checkboxes directly in reading mode.",
                  "- **Lumiverse Desktop**: Send any floating book to a native pop-out window \u2014 changes stay live-synced across all open views."
                ].join(`
`)
              },
              {
                id: p2Id,
                content: [
                  "## Organizing Your Lore",
                  "",
                  "- [x] Open the **Spell Book** tab in the Lumiverse Drawer",
                  "- [ ] Create a **Character** book for bio, secrets, or relationships",
                  "- [ ] Create a **Chat** book for active scene notes and quest tracking",
                  "- [ ] Customize your glass opacity, accent color, and page-turn animation",
                  "",
                  "> Tip: Use `Auto-Paginate` in the footer to split long notes cleanly across pages."
                ].join(`
`)
              }
            ]
          },
          {
            id: entry2Id,
            title: "Markdown Cheatsheet",
            icon: "scroll",
            updatedAt: now,
            pages: [
              {
                id: p3Id,
                content: [
                  "# Formatting Reference",
                  "",
                  "**Bold**, *italic*, ~~strikethrough~~, and `inline code`.",
                  "",
                  "| Element | Syntax |",
                  "| --- | --- |",
                  "| Heading | `# Title` |",
                  "| Checklist | `- [ ] Task` |",
                  "| Quote | `> Spoken lore` |",
                  "",
                  "```text",
                  "Fenced code blocks work too.",
                  "```"
                ].join(`
`)
              }
            ]
          }
        ],
        windowState: win,
        createdAt: now,
        updatedAt: now
      }
    ],
    settings: { ...DEFAULT_SETTINGS },
    lastActiveBookId: bookId
  };
}

// src/backend.ts
var EXTENSION_TAG = "[Spell Book]";
var STATE_FILE = "spell-book-state.json";
async function generateBackendUuid(api = spindle, version = "v7") {
  if (!api.uuid || (api.host?.capabilities?.["uuid-v1"] ?? 0) < 1) {
    throw new Error(`${EXTENSION_TAG} Requires Lumiverse host capability 'uuid-v1'.`);
  }
  return version === "v4" ? await api.uuid.v4() : await api.uuid.v7();
}
async function readUserState(api, userId) {
  if (api.userStorage?.getJson) {
    return await api.userStorage.getJson(STATE_FILE, {
      fallback: null,
      userId
    });
  }
  return await api.storage.getJson(`${userId}/${STATE_FILE}`, {
    fallback: null
  });
}
async function writeUserState(api, userId, state) {
  if (api.userStorage?.setJson) {
    await api.userStorage.setJson(STATE_FILE, state, { indent: 2, userId });
    return;
  }
  await api.storage.setJson(`${userId}/${STATE_FILE}`, state, { indent: 2 });
}
function registerSpellBookBackend(api = spindle) {
  const userStateCache = new Map;
  async function ensureState(userId) {
    const cached = userStateCache.get(userId);
    if (cached)
      return cached;
    const stored = await readUserState(api, userId);
    if (stored) {
      const fallbackIds = [];
      for (let i = 0;i < 8; i++) {
        fallbackIds.push(await generateBackendUuid(api, "v7"));
      }
      let cursor = 0;
      const normalized = normalizeState(stored, () => {
        const id = fallbackIds[cursor++];
        if (!id) {
          throw new Error(`${EXTENSION_TAG} Unexpectedly exhausted preallocated UUIDs during normalization.`);
        }
        return id;
      });
      if (normalized) {
        userStateCache.set(userId, normalized);
        return normalized;
      }
    }
    const seeded = await createSeedState(() => generateBackendUuid(api, "v7"));
    await writeUserState(api, userId, seeded);
    userStateCache.set(userId, seeded);
    return seeded;
  }
  function reply(userId, payload, frontendSessionId) {
    const supportsSessionRouting = (api.host?.capabilities?.["frontend-session-routing-v1"] ?? 0) >= 1;
    if (frontendSessionId && supportsSessionRouting) {
      api.sendToFrontend(payload, userId, { frontendSessionId });
    } else {
      api.sendToFrontend(payload, userId);
    }
  }
  const unsubMessages = api.onFrontendMessage(async (rawMsg, userId, frontendSessionId) => {
    if (!rawMsg || typeof rawMsg !== "object")
      return;
    const msg = rawMsg;
    try {
      switch (msg.type) {
        case "spellbook:load": {
          const state = await ensureState(userId);
          reply(userId, { type: "spellbook:state", state, requestId: msg.requestId }, frontendSessionId);
          break;
        }
        case "spellbook:save": {
          const fallbackIds = [];
          for (let i = 0;i < 8; i++) {
            fallbackIds.push(await generateBackendUuid(api, "v7"));
          }
          let cursor = 0;
          const normalized = normalizeState(msg.state, () => {
            const id = fallbackIds[cursor++];
            if (!id) {
              throw new Error(`${EXTENSION_TAG} Exhausted UUID pool while normalizing save payload.`);
            }
            return id;
          });
          if (!normalized) {
            reply(userId, {
              type: "spellbook:error",
              message: "Invalid Spell Book state payload.",
              requestId: msg.requestId
            }, frontendSessionId);
            return;
          }
          await writeUserState(api, userId, normalized);
          userStateCache.set(userId, normalized);
          api.sendToFrontend({
            type: "spellbook:state",
            state: normalized,
            requestId: msg.requestId,
            sourceClientId: msg.clientId
          }, userId);
          break;
        }
        case "spellbook:reset": {
          const seeded = await createSeedState(() => generateBackendUuid(api, "v7"));
          await writeUserState(api, userId, seeded);
          userStateCache.set(userId, seeded);
          api.sendToFrontend({
            type: "spellbook:state",
            state: seeded,
            requestId: msg.requestId,
            sourceClientId: msg.clientId
          }, userId);
          break;
        }
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      api.log.error(`${EXTENSION_TAG} Message error (${msg.type}): ${message}`);
      reply(userId, { type: "spellbook:error", message, requestId: msg.requestId }, frontendSessionId);
    }
  });
  const unsubLogout = api.on("USER_LOGGED_OUT", (payload) => {
    const uid = payload?.userId;
    if (uid) {
      userStateCache.delete(uid);
    }
  });
  api.log.info(`${EXTENSION_TAG} Backend initialized.`);
  return () => {
    unsubMessages();
    unsubLogout();
    userStateCache.clear();
  };
}
if (typeof spindle !== "undefined") {
  registerSpellBookBackend(spindle);
}
export {
  generateBackendUuid,
  registerSpellBookBackend
};
