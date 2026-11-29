# Desktop UI patterns

Each rule holds for any desktop app. A rule marked *(Windows)* depends on how Windows handles windows. Pixel values and app details stay in each project's docs (`../SKILL.md`, principle 3).

## Lists and menus

1. **A row shows the name only.** The full path, size or date shows on demand: on hover, in a status line or a title line. A row that carries details is slower to scan.
2. **An icon column is the scan anchor.** Every row starts with an icon of the same size in the same column. The eye runs down the icons, then reads one name.
3. **Rows with the same name get a short disambiguator**, for example the parent folder's name in a lighter colour. Show it only on the rows that clash.
4. **Keep a steady row rhythm**: one fixed row height, no gaps between rows, and a hover highlight across the whole row width.
5. **A long list scrolls inside a fixed maximum height.** It never grows past the screen's work area.

## Popups and submenus

6. **A drop-down list is visibly apart from the strip that opens it**: its own surface colour, a shadow, and a small inset from the strip's edges.
7. **A popup opens where there is room.** Open downward, or upward when the space below is too small. Open to the right, or to the left at the screen edge. The anchor stays where it is, and the popup stays inside the work area (above the taskbar).
8. **A cascading submenu works like the system's menus.** It opens when the pointer reaches the row's chevron (or on a click there). Its first row is level with the parent row. Pointing at another row of the parent closes it. Closing the parent closes every submenu.
9. **Choosing an item closes the whole cascade**, the parent list included.

## Windows attached to other apps

10. **A helper window never takes the focus.** It is a non-activating window, so the user's typing stays in the target app.
11. **An attached window is not always-on-top.** *(Windows)* Keep it just above its target window in the z-order. Make it topmost only while the target is the foreground window. A click inside the target raises the target without a focus event, so re-check the order on a timer or on a location or z-order change event, not only on focus.
12. **An attached window follows its target.** It moves, hides and closes with the target. A popup opened from it closes when the target closes or changes place.

## Visual style

13. **Quiet by default.** Use the host's greys, flat buttons, the system font, and the system's light or dark mode. Use one accent colour only for state the user must notice. A loud badge or a bright bar next to another app's window reads as an ad.
14. **A transparent popup draws its own shadow.** If the window is transparent, turn off the system shadow and give the card a drawn shadow, with padding inside the window so that the shadow is not clipped.

## Verification

15. **Guard every scripted click.** Before a test, check that the owner has been idle for a while. Right before each click, check that the window under the point belongs to the process under test. If a check fails, click nothing. The commands and helpers: the AI-Obsidian vault note "Windows mouse buttons and hotkeys", section "Guard every scripted click".
16. **Test the placement math in unit tests**: right and left flip, upward opening, the taskbar edge. Then check the common case in the running app.
