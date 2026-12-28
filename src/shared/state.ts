import {
  DEFAULT_SETTINGS,
  createDefaultWindowState,
  type BookScope,
  type PageAnimationStyle,
  type SpellBook,
  type SpellBookSettings,
  type SpellBookState,
  type SpellEntry,
  type SpellIconId,
  type SpellPage,
  type TouchScrollPreference,
} from "./types.js";
import { SPELL_ICON_IDS } from "./icons.js";

const VALID_SCOPES = new Set<BookScope>(["global", "character", "chat"]);
const VALID_ANIMATIONS = new Set<PageAnimationStyle>(["flip", "fade", "slide", "none"]);
const VALID_TOUCH_MODES = new Set<TouchScrollPreference>(["guarded", "native"]);
const VALID_ICONS = new Set<SpellIconId>(SPELL_ICON_IDS);

function clamp(n: number, min: number, max: number, fallback: number): number {
  return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : fallback;
}

export function normalizeSettings(raw: Partial<SpellBookSettings> | null | undefined): SpellBookSettings {
  const input = raw ?? {};
  return {
    glassOpacity: clamp(Number(input.glassOpacity), 0.15, 0.98, DEFAULT_SETTINGS.glassOpacity),
    fontScale: clamp(Number(input.fontScale), 0.75, 1.4, DEFAULT_SETTINGS.fontScale),
    pageAnimation: VALID_ANIMATIONS.has(input.pageAnimation as PageAnimationStyle)
      ? (input.pageAnimation as PageAnimationStyle)
      : DEFAULT_SETTINGS.pageAnimation,
    pageAnimationSpeedMs: clamp(
      Number(input.pageAnimationSpeedMs),
      80,
      800,
      DEFAULT_SETTINGS.pageAnimationSpeedMs,
    ),
    autoPaginate: typeof input.autoPaginate === "boolean" ? input.autoPaginate : DEFAULT_SETTINGS.autoPaginate,
    paginateCharLimit: clamp(
      Number(input.paginateCharLimit),
      600,
      12000,
      DEFAULT_SETTINGS.paginateCharLimit,
    ),
    doubleClickToEdit:
      typeof input.doubleClickToEdit === "boolean"
        ? input.doubleClickToEdit
        : DEFAULT_SETTINGS.doubleClickToEdit,
    snapToEdge: typeof input.snapToEdge === "boolean" ? input.snapToEdge : DEFAULT_SETTINGS.snapToEdge,
    touchScrollMode: VALID_TOUCH_MODES.has(input.touchScrollMode as TouchScrollPreference)
      ? (input.touchScrollMode as TouchScrollPreference)
      : DEFAULT_SETTINGS.touchScrollMode,
    showFloatingLauncher:
      typeof input.showFloatingLauncher === "boolean"
        ? input.showFloatingLauncher
        : DEFAULT_SETTINGS.showFloatingLauncher,
    launcherX: clamp(Number(input.launcherX), 0, 4096, DEFAULT_SETTINGS.launcherX),
    launcherY: clamp(Number(input.launcherY), 0, 4096, DEFAULT_SETTINGS.launcherY),
    launcherSize: clamp(Number(input.launcherSize), 36, 80, DEFAULT_SETTINGS.launcherSize),
    launcherRadius: clamp(Number(input.launcherRadius), 0, 50, DEFAULT_SETTINGS.launcherRadius),
    launcherOpacity: clamp(Number(input.launcherOpacity), 0.25, 1.0, DEFAULT_SETTINGS.launcherOpacity),
    launcherIcon: VALID_ICONS.has(input.launcherIcon as SpellIconId)
      ? (input.launcherIcon as SpellIconId)
      : DEFAULT_SETTINGS.launcherIcon,
    launcherIconUrl:
      typeof input.launcherIconUrl === "string" && input.launcherIconUrl.trim()
        ? input.launcherIconUrl.trim()
        : null,
    launcherIconMime:
      typeof input.launcherIconMime === "string" && input.launcherIconMime.trim()
        ? input.launcherIconMime.trim()
        : null,
    launcherDecorUrl:
      typeof input.launcherDecorUrl === "string" && input.launcherDecorUrl.trim()
        ? input.launcherDecorUrl.trim()
        : null,
    launcherDecorMime:
      typeof input.launcherDecorMime === "string" && input.launcherDecorMime.trim()
        ? input.launcherDecorMime.trim()
        : null,
  };
}

export function normalizeState(
  raw: unknown,
  generateId: () => string,
): SpellBookState | null {
  if (!raw || typeof raw !== "object") return null;
  const candidate = raw as Partial<SpellBookState>;
  if (!Array.isArray(candidate.books)) return null;

  const now = new Date().toISOString();
  const books: SpellBook[] = candidate.books
    .filter((b): b is SpellBook => Boolean(b && typeof b === "object"))
    .map((book, idx) => {
      const icon: SpellIconId = VALID_ICONS.has(book.icon) ? book.icon : "book";
      const scope: BookScope = VALID_SCOPES.has(book.scope) ? book.scope : "global";
      const entries: SpellEntry[] = Array.isArray(book.entries)
        ? book.entries
            .filter((e): e is SpellEntry => Boolean(e && typeof e === "object"))
            .map((entry) => {
              const pages: SpellPage[] =
                Array.isArray(entry.pages) && entry.pages.length > 0
                  ? entry.pages.map((p) => ({
                      id: typeof p?.id === "string" && p.id ? p.id : generateId(),
                      content: typeof p?.content === "string" ? p.content : "",
                    }))
                  : [{ id: generateId(), content: "" }];
              return {
                id: typeof entry.id === "string" && entry.id ? entry.id : generateId(),
                title: typeof entry.title === "string" && entry.title.trim() ? entry.title.trim() : "Untitled Note",
                icon: VALID_ICONS.has(entry.icon) ? entry.icon : "scroll",
                pages,
                updatedAt: typeof entry.updatedAt === "string" ? entry.updatedAt : now,
              };
            })
        : [];

      const fallbackWin = createDefaultWindowState(idx);
      const rawWin = book.windowState ?? fallbackWin;
      const activeEntryId =
        typeof rawWin.activeEntryId === "string" && entries.some((e) => e.id === rawWin.activeEntryId)
          ? rawWin.activeEntryId
          : entries[0]?.id ?? null;

      const activeEntry = entries.find((e) => e.id === activeEntryId);
      const maxPage = Math.max(0, (activeEntry?.pages.length ?? 1) - 1);

      return {
        id: typeof book.id === "string" && book.id ? book.id : generateId(),
        name: typeof book.name === "string" && book.name.trim() ? book.name.trim() : "Spell Book",
        icon,
        scope,
        scopeTargetId: scope === "global" ? null : typeof book.scopeTargetId === "string" ? book.scopeTargetId : null,
        scopeTargetLabel:
          scope === "global" ? null : typeof book.scopeTargetLabel === "string" ? book.scopeTargetLabel : null,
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
          sidebarCollapsed: Boolean(rawWin.sidebarCollapsed),
        },
        createdAt: typeof book.createdAt === "string" ? book.createdAt : now,
        updatedAt: typeof book.updatedAt === "string" ? book.updatedAt : now,
      };
    });

  const lastActiveBookId =
    typeof candidate.lastActiveBookId === "string" && books.some((b) => b.id === candidate.lastActiveBookId)
      ? candidate.lastActiveBookId
      : books[0]?.id ?? null;

  return {
    schemaVersion: 1,
    books,
    settings: normalizeSettings(candidate.settings),
    lastActiveBookId,
  };
}

export async function createSeedState(generateIdAsync: () => Promise<string>): Promise<SpellBookState> {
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
                  "- **Lumiverse Desktop**: Send any floating book to a native pop-out window — changes stay live-synced across all open views.",
                ].join("\n"),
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
                  "> Tip: Use `Auto-Paginate` in the footer to split long notes cleanly across pages.",
                ].join("\n"),
              },
            ],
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
                  "```",
                ].join("\n"),
              },
            ],
          },
        ],
        windowState: win,
        createdAt: now,
        updatedAt: now,
      },
    ],
    settings: { ...DEFAULT_SETTINGS },
    lastActiveBookId: bookId,
  };
}
