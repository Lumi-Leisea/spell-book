# Changelog

All notable changes to **Spell Book** (`spell_book`) for Lumiverse will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.1.1] - 2026-12-28 14:05:06 -05:00 (`d6a0c48`, `c1ce2b6`)

### Added

- **Customizable Floating Widget Icon & Decoration** (`d6a0c48`, 2026-12-28 14:05:06 -05:00):
  - Added Luminote-inspired launcher customization in the Drawer Settings tab with live preview: built-in SVG icon picker, custom image/GIF/MP4/WebM icon URL or local upload (`launcherIconUrl`, `launcherIconMime`), optional decoration frame overlay (`launcherDecorUrl`, `launcherDecorMime`, using Lumiverse `--decoration-to-avatar-ratio` / `--custom-avatar-avatar-decoration-border-position` layering), plus in-place Size (`36px–80px`), Roundness (`0%–50%`), and Opacity (`25%–100%`) sliders with zero widget teardown flicker.
  - Added automatic `<video>` pause/cleanup on launcher teardown and unit tests verifying in-place resize, custom GIF icon, and WebM decoration rendering.
- **Floating Launcher Orb Widget** (`c1ce2b6`, 2026-12-28 13:59:38 -05:00):
  - Added a draggable 48×48 glassmorphism floating launcher button (`ctx.ui.createFloatWidget` at index `0`) that opens or hides the active in-scope Spell Book floating window with a single click and displays an open-book count badge.
  - Persisted launcher screen coordinates (`launcherX`, `launcherY`) across sessions and added a drag-distance guard so dragging never accidentally toggles books.
  - Added a **Show floating Spell Book launcher button** toggle in the Drawer Settings tab (`showFloatingLauncher`, enabled by default).

### Changed

- **Widget Slot Accounting & Desktop Pop-Out Alignment**:
  - Dynamically adjusts the concurrent floating book cap to 3 when the floating launcher orb is enabled (or 4 when disabled) to stay within Lumiverse's 4-widget-per-extension limit.
  - Updated `setupWidget(ctx, target)` in `src/widget.ts` so Lumiverse Desktop pop-outs map `target.index` deterministically with the launcher orb at index `0`.
  - Expanded mock-host tests (`tests/spell-book.test.ts`) to cover launcher mounting, teardown, and shifted pop-out widget indexing.

## [0.1.0] - 2026-12-28 13:43:26 -05:00 (`bf7b5d0`)

### Added

- **Initial Native Lumiverse Spindle Extension**:
  - Created `spindle.json` manifest for **Spell Book** (`spell_book`) targeting Lumiverse `1.3.0+` with `entry_backend`, `entry_frontend`, and `entry_frontend_widget` prebuilt bundles (`dist/backend.js`, `dist/frontend.js`, `dist/widget.js`).
  - Added backend Spindle worker (`src/backend.ts`) using per-user `spindle.userStorage`, host UUID capability enforcement (`uuid-v1` / `frontend-uuid-v1`), and live multi-session broadcast sync across the Drawer, floating windows, and Desktop pop-outs.
  - Built **Global**, **Character-specific**, and **Chat-specific** book scoping (`chat.active` + `CHAT_SWITCHED`) that automatically hides out-of-scope floating books on switch and restores them on return, while keeping all books browsable via scope filter pills in the Drawer tab.
  - Built glassmorphism reader/editor UI (`src/ui/book-view.ts`, `src/ui/drawer-view.ts`, `src/ui/styles.ts`) with safe Markdown rendering, clickable task checkboxes, multi-page Flip/Fade/Slide transitions, Auto-Split pagination, drag-and-drop entry reordering, per-book backgrounds/accents/icons/shortcuts, inline Drawer reading mode, and JSON backup/restore.
  - Added Lumiverse Desktop native pop-out entrypoint (`src/widget.ts`) and mock-host unit/integration test suite (`tests/spell-book.test.ts`).
