# Desktop UI patterns: index

The rules hold for any desktop app and any toolkit. Each topic file holds rules with stable IDs (`L1`, `W3`). A new rule takes the next free number in its file, and an ID is never reused.

| File | IDs | Covers |
|---|---|---|
| [`lists.md`](lists.md) | L | rows, icons, list length and order, ranking, filtering, list keys |
| [`menus.md`](menus.md) | M | drop-downs, popup placement, cascading submenus, dismissal, pie menus |
| [`windows.md`](windows.md) | W | posture, summoning, focus, z-order, attached windows, single instance, window state, monitors, DPI, first run, settings, startup |
| [`input.md`](input.md) | I | keyboard access, Tab order, Enter and Esc, access keys, shortcuts, pointer targets, modes |
| [`feedback.md`](feedback.md) | F | response times, progress, tooltips, notifications, tray icons, confirmations, errors, wording |
| [`look.md`](look.md) | V | colour, shadows, spacing, fonts, contrast, accessible names, motion |
| [`verification.md`](verification.md) | T | testing a desktop window, scripted clicks |

## Tags

Every rule ends with its basis. The tags follow `tiered-research`'s tiers:

- **T1**: a platform owner's own docs (Microsoft, Apple, GNOME, KDE), or a vendor's docs for its own product.
- **T2**: peer-reviewed studies. A rule needs two agreeing studies, or one that explains a T1 rule. One study alone is written "one study finds".
- **book**: taught by a well-known book. An expert's account, not evidence.
- **T4**: blogs and articles. Raymond Chen's *The Old New Thing* and Nielsen Norman Group count as T4 with weight.
- **observed**: no published source; it rests on what one app showed (`../readme.md`).
- *(Windows)* or *(macOS)*: the rule depends on that platform.

The source IDs (`S30`, `C4`, `R-Fitts`) are rows in [`research.md`](research.md), which also holds the verdicts, the gaps and the re-check date. Pixel values and one app's details stay in that app's docs (`../SKILL.md`, principle 3). Platform numbers are given only where a platform owner states them.
