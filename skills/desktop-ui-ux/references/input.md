# Input: keyboard, pointer and modes

Index and tags: [`patterns.md`](patterns.md).

## Keyboard

- **I1. Make every action reachable by keyboard, and never make a shortcut the only way to do it.** Test the app with the keyboard alone. Basis: T1 (S30, S57, S63, S47).
- **I2. Keep Tab order in reading order, cycling both ways.** Give a group of controls one tab stop, with the arrow keys moving inside it. Put first focus on the control most likely used first. Always show the focus, and make it look different from a selection. Never disable the control that has the focus. Basis: T1 (S30, S57, S63).
- **I3. Enter runs the default button, and Esc cancels or closes.** For a risky choice, the safe button is the default. On macOS, Cmd-Period also cancels, and Cancel is never the default. Basis: T1 (S30, S57, S52).
- **I4. Give menus and most controls access keys** (Alt plus an underlined letter). *(Windows, GNOME)*
  - Pick an early, wide letter, unique within each menu level.
  - Skip OK, Cancel and Close, which Enter and Esc already cover.
  - Number dynamic menu items 1 to 9.
  - Basis: T1 (S30, S57).
- **I5. Never give a well-known shortcut a new meaning, and stay off the system's modifiers.** The platforms differ:
  - Windows: Ctrl+letter, with Ctrl+G/J/K/L/M/Q/R/T still free. Avoid the Windows logo key, and avoid Alt+letter, which clashes with access keys. Avoid Ctrl+Alt, which some layouts read as AltGr.
  - GNOME: prefer Ctrl+letter, and avoid Alt and Super.
  - macOS: Command first and Shift second. Use Option sparingly, and avoid Control.
  - Basis: T1 (S30, S57, S47), book (B7, on following conventions).
- **I6. Show each command's shortcut beside it, in menus and tooltips, so users can move from the mouse to the keys.** An app with many shortcuts lets users remap them. Basis: T1 (S30, S48), T2 one study finds (R-Grossman), book (B3).

## Pointer

- **I7. When the window is docked to a screen edge, put its main targets on that edge or corner, with no gap.** The pointer stops at the edge, so the target is in effect infinitely deep. An edge between two monitors does not stop the pointer. Basis: T2 (R-Fitts, R-Walker, R-Appert).
- **I8. Size and place targets by how often they are used.** Frequent targets are big, and close to where the pointer is when the window opens. Keep every target at least the platform minimum. Windows: 16×16 at 96 dpi, with targets touching or at least 5 px apart. Basis: T2 (R-Fitts), T1 (S37, S45); macOS minimum not yet checked (see the research gaps).

## Modes

- **I9. Avoid modes.** When a utility needs one (for example, picking a window), let it last only while a key is held, or show it loudly and let Esc leave it. Basis: book (B5, B1).
- **I10. Offer one visible way to do each action, plus one shortcut.** More paths make the UI harder to learn, and no shortcut slows down experts. Basis: book (B5), T4 (N1); the experts disagree on how far to take it.
