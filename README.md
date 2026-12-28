# Spell Book (Lumiverse Extension)

A glassmorphism multi-book Markdown notepad rebuilt from scratch for **Lumiverse** using the Spindle extension API.

## Features
- **Scoped Books**: Set any book to **Global**, **Character-specific**, or **Chat-specific**. Out-of-scope floating books automatically hide when you switch chats or characters and reappear when you return, while all books remain browsable in the Drawer tab with scope filter pills.
- **Floating Windows + Inline Drawer Mode**: Float up to 4 books simultaneously (`ui_panels`) or open any book directly inside the Lumiverse Drawer tab (ideal for mobile or when floating widgets are disabled).
- **Lumiverse Desktop Pop-Outs**: Ships a dedicated `entry_frontend_widget` (`dist/widget.js`) exporting `setupWidget(ctx, target)` for native OS pop-out windows with live backend synchronization across all open views.
- **Rich Markdown & Interactive Checklists**: Headings, tables, quotes, code blocks, images, links, and clickable task checkboxes that persist straight back to Markdown.
- **Multi-Page Entries & Auto-Split**: Book-style pagination with Flip / Fade / Slide transitions and configurable auto-pagination.
- **Customization**: Per-book icons, custom background images (URL or optimized local upload) with blur & opacity controls, accent color override, keyboard shortcuts, glass opacity, font scale, and JSON backup/restore.

## Development

```bash
bun install
bun run check
```
