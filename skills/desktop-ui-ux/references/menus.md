# Menus and popups

Index and tags: [`patterns.md`](patterns.md).

- **M1. A drop-down list is visibly apart from the strip that opens it**: its own raised surface, a shadow or a 1 px outline, and a small inset from the strip's edges. Basis: T1 partly (S7), observed for the inset.
- **M2. A popup opens where there is room.** Open downward, or upward when the space below is too small. Open to the right, or to the left at the screen edge. It never covers its anchor, the anchor stays where it is, and the popup stays inside the work area. A popup from a tray icon opens near the icon and away from the taskbar. Basis: T1 (S8, S9, S10, S33).
- **M3. A cascading submenu works like the system's menus.**
  - It opens when the pointer rests on the row or its chevron, after the system's menu show delay (read the setting; never hard-code a value), or at once on a click.
  - Its first row is level with the parent row *(observed)*. Pointing at another row of the parent closes it, and closing the parent closes every submenu.
  - Command menus keep to one submenu level, two at most. Windows caps a level at 25 items, or 15 in a context menu. GNOME asks for 3 to 12 items per menu and 3 to 6 per submenu.
  - A browser of a deep hierarchy, such as folders, may cascade further.
  - Basis: T1 (S3, S11, S5, S4, S12), T2 one study each (T2a, T2b), observed.
- **M4. Choosing an item closes the whole cascade**, the parent list included. Basis: T1 partly (S3, S10, S13).
- **M5. A light popup closes on a click outside it, and Esc works in layers.** The first Esc clears the query, the next goes back one page or level, and the last hides the window. Basis: T1 (S33, S13, S57), T1 for one vendor (S65).
- **M6. For a small fixed set of commands opened at the pointer, consider a pie or marking menu.** Experts then flick in a direction without looking. Basis: T2 (R-Callahan, R-KurtBux).
- **M7. Avoid long, narrow paths that the pointer must follow**, such as thin hover strips or narrow corridors into a submenu. Widen them, or forgive a slip with a short delay before closing. Basis: T2 law (R-Accot), widely replicated; it explains M3.
