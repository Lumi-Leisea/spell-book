export type BookScope = "global" | "character" | "chat";

export type PageAnimationStyle = "flip" | "fade" | "slide" | "none";

export type TouchScrollPreference = "guarded" | "native";

export type SpellIconId =
  | "book"
  | "wizard-hat"
  | "scroll"
  | "sparkles"
  | "feather"
  | "flame"
  | "moon"
  | "compass"
  | "castle"
  | "sword"
  | "shield"
  | "flask"
  | "star"
  | "heart"
  | "skull"
  | "map"
  | "key"
  | "bookmark";

export interface ActiveChatContext {
  chatId: string | null;
  characterId: string | null;
  avatarImageId?: string | null;
}

export interface SpellPage {
  id: string;
  content: string;
}

export interface SpellEntry {
  id: string;
  title: string;
  icon: SpellIconId;
  pages: SpellPage[];
  updatedAt: string;
}

export interface BookWindowState {
  isOpen: boolean;
  x: number;
  y: number;
  width: number;
  height: number;
  locked: boolean;
  activeEntryId: string | null;
  activePageIndex: number;
  sidebarCollapsed: boolean;
}

export interface SpellBook {
  id: string;
  name: string;
  icon: SpellIconId;
  scope: BookScope;
  /** Bound characterId (when scope === 'character') or chatId (when scope === 'chat'). Null for global. */
  scopeTargetId: string | null;
  /** Optional human-readable label for the bound chat/character. */
  scopeTargetLabel: string | null;
  backgroundUrl: string | null;
  backgroundBlur: number;
  backgroundOpacity: number;
  accentColor: string | null;
  shortcut: string | null;
  entries: SpellEntry[];
  windowState: BookWindowState;
  createdAt: string;
  updatedAt: string;
}

export interface SpellBookSettings {
  glassOpacity: number;
  fontScale: number;
  pageAnimation: PageAnimationStyle;
  pageAnimationSpeedMs: number;
  autoPaginate: boolean;
  paginateCharLimit: number;
  doubleClickToEdit: boolean;
  snapToEdge: boolean;
  touchScrollMode: TouchScrollPreference;
  showFloatingLauncher: boolean;
  launcherX: number;
  launcherY: number;
  launcherSize: number;
  launcherRadius: number;
  launcherOpacity: number;
  launcherIcon: SpellIconId;
  launcherIconUrl: string | null;
  launcherIconMime: string | null;
  launcherDecorUrl: string | null;
  launcherDecorMime: string | null;
}

export interface SpellBookState {
  schemaVersion: 1;
  books: SpellBook[];
  settings: SpellBookSettings;
  lastActiveBookId: string | null;
}

export const MAX_FLOATING_BOOKS = 4;

export const DEFAULT_SETTINGS: SpellBookSettings = {
  glassOpacity: 0.78,
  fontScale: 1.0,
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
  launcherOpacity: 1.0,
  launcherIcon: "wizard-hat",
  launcherIconUrl: null,
  launcherIconMime: null,
  launcherDecorUrl: null,
  launcherDecorMime: null,
};

export function createDefaultWindowState(index = 0): BookWindowState {
  const offset = (index % 4) * 32;
  return {
    isOpen: false,
    x: 96 + offset,
    y: 88 + offset,
    width: 680,
    height: 540,
    locked: false,
    activeEntryId: null,
    activePageIndex: 0,
    sidebarCollapsed: false,
  };
}

export type FrontendToBackendMessage =
  | { type: "spellbook:load"; requestId?: string }
  | { type: "spellbook:save"; state: SpellBookState; requestId?: string; clientId?: string }
  | { type: "spellbook:reset"; requestId?: string; clientId?: string };

export type BackendToFrontendMessage =
  | { type: "spellbook:state"; state: SpellBookState; requestId?: string; sourceClientId?: string }
  | { type: "spellbook:error"; message: string; requestId?: string };
