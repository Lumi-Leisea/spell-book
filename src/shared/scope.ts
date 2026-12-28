import type { ActiveChatContext, BookScope, SpellBook } from "./types.js";

export type ScopeFilter = "in-scope" | "all" | BookScope;

export function isBookInScope(book: SpellBook, active: ActiveChatContext): boolean {
  if (book.scope === "global") return true;
  if (book.scope === "character") {
    return Boolean(active.characterId && book.scopeTargetId === active.characterId);
  }
  if (book.scope === "chat") {
    return Boolean(active.chatId && book.scopeTargetId === active.chatId);
  }
  return false;
}

export function filterBooksByScope(
  books: SpellBook[],
  filter: ScopeFilter,
  active: ActiveChatContext,
): SpellBook[] {
  if (filter === "all") return books;
  if (filter === "in-scope") return books.filter((b) => isBookInScope(b, active));
  return books.filter((b) => b.scope === filter);
}

export function getScopeLabel(scope: BookScope): string {
  switch (scope) {
    case "global":
      return "Global";
    case "character":
      return "Character";
    case "chat":
      return "Chat";
  }
}

export function getBookScopeDescription(book: SpellBook, active: ActiveChatContext): string {
  if (book.scope === "global") return "Available everywhere";
  const inScope = isBookInScope(book, active);
  const label = book.scopeTargetLabel || shortId(book.scopeTargetId);
  if (book.scope === "character") {
    return inScope ? `Character · ${label} (active)` : `Character · ${label}`;
  }
  return inScope ? `Chat · ${label} (active)` : `Chat · ${label}`;
}

export function shortId(id: string | null): string {
  if (!id) return "Unbound";
  return id.length > 10 ? `${id.slice(0, 8)}…` : id;
}

export function getVisibleFloatingBooks(
  books: SpellBook[],
  active: ActiveChatContext,
  maxFloating: number,
): SpellBook[] {
  return books
    .filter((book) => book.windowState.isOpen && isBookInScope(book, active))
    .slice(0, maxFloating);
}
