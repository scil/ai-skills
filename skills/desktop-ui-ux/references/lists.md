# Lists

Index and tags: [`patterns.md`](patterns.md).

## Rows

- **L1. A row in a compact list shows the name only.** The full path, size or date shows on demand: on hover (a tooltip), in a status line or a title line. A details view with columns is a different control and may show them. Basis: T1 partly (S1, S2, S3), observed.
- **L2. An icon column is the scan anchor.** Within a group, every row has an icon of the same size in the same column, or no row has one. Basis: T1 partly (S4, S5, S6).
- **L3. Rows with the same name get a short disambiguator**, for example the parent folder's name in a lighter colour. Show it only on the rows that clash. Basis: observed. KDE asks for no duplicate labels in one window (S63).
- **L4. Keep a steady row rhythm**: one fixed row height, no gaps, a highlight across the whole row width, and a list height that shows whole rows only. Basis: T1 partly (S2), observed.
- **L5. A long list scrolls inside a fixed maximum height**, inside the work area (the screen minus the taskbar). Windows list views show 3 to 20 items, and at least 5 when the list can be long. Basis: T1 (S2, S6).

## Length and order

- **L6. Keep a list of choices short, ordered and stable.** Prefer one broader level to deeper nesting. Choice time grows slowly with the count only for users who know where items are; newcomers scan every row. Basis: T2 (R-Hick, R-Hyman, R-Cockburn); T1 item limits in M3.
- **L7. Put up to about 4 frequent items above a separator, and keep the rest in a fixed order** (a split menu). The top part is chosen by frequency and stays stable. Basis: T2 (R-Sears, R-Findlater04).
- **L8. Never reorder items on the fly.** To promote predicted items, copy them into an extra area, or show them first while the rest fade in. Every item keeps its place. Basis: T2 (R-Findlater04, R-Gajos, R-Findlater09).
- **L9. Offer a short, de-duplicated recent list next to the stable main list.** Most commands and visits repeat recent ones. Basis: T2 (R-Greenberg, R-Tauscher).

## Ranking and filtering

- **L10. Rank results by learned use, tied to the exact query typed, and keep each item's ID stable so the learning sticks.** Let the user clear the history. Basis: T1 for each vendor (S72, S73, S65); two vendors agree.
- **L11. Filter as the user types, with fuzzy matching.** Score matches at word starts, camelCase humps and runs of letters above scattered letters, and forgive small typos. Basis: T4 (implementations agree; no specification), T1 for one vendor (S65).

## Keys and clicks

- **L12. Make a list keyboard-first.** The arrow keys move the selection, Enter runs the first action, and a modifier+Enter runs the second. Frequent actions get shortcuts, and Backspace on an empty query goes back. Basis: T1 for each vendor (S69, S65), T4 (N3); three sources agree.
- **L13. A click selects and a double-click runs, unless the user turns on single-click activation.** A launcher whose rows are commands may run on a single click by default. Basis: T1 for one vendor (S65); a single source.
