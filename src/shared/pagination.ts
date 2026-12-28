import type { SpellEntry, SpellPage } from "./types.js";

/**
 * Splits a single combined Markdown string into readable pages no longer than `limit` chars,
 * preferring paragraph (`\n\n`) and line (`\n`) boundaries.
 */
export function splitMarkdownIntoPages(
  fullContent: string,
  limit: number,
  generateId: () => string,
  existingPages: SpellPage[] = [],
): SpellPage[] {
  const safeLimit = Math.max(400, Math.floor(limit || 2800));
  const normalized = fullContent.replace(/\r\n/g, "\n");

  if (normalized.length <= safeLimit) {
    return [
      {
        id: existingPages[0]?.id ?? generateId(),
        content: normalized,
      },
    ];
  }

  const chunks: string[] = [];
  let remaining = normalized;

  while (remaining.length > safeLimit) {
    let splitIdx = remaining.lastIndexOf("\n\n", safeLimit);
    if (splitIdx < safeLimit * 0.55) {
      splitIdx = remaining.lastIndexOf("\n", safeLimit);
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
    content,
  }));
}

/**
 * Combines all pages of an entry and redistributes them according to `limit`.
 * Returns true if the page structure changed.
 */
export function autoPaginateEntry(
  entry: SpellEntry,
  limit: number,
  generateId: () => string,
): boolean {
  if (!entry.pages || entry.pages.length === 0) {
    entry.pages = [{ id: generateId(), content: "" }];
    return true;
  }

  const combined = entry.pages.map((p) => p.content).join("\n\n");
  if (combined.length <= limit && entry.pages.length === 1) {
    return false;
  }

  const nextPages = splitMarkdownIntoPages(combined, limit, generateId, entry.pages);
  const changed =
    nextPages.length !== entry.pages.length ||
    nextPages.some((p, i) => p.content !== entry.pages[i]?.content);

  if (changed) {
    entry.pages = nextPages;
  }
  return changed;
}
