# Windows: posture, focus, placement and lifetime

Index and tags: [`patterns.md`](patterns.md).

## Posture and summoning

- **W1. Give each window a deliberate posture.** A launcher or popup is transient: it opens on demand, does one job and closes itself. A tray process is a background helper: it stays silent until it has something useful to say. A main window is sovereign: it is used for long stretches and may be dense. Basis: book (B1).
- **W2. Summon a transient window with one global hotkey that the user can rebind, and handle a hotkey that is already taken.**
  - Registering a hotkey fails when another program holds it. Tell the user and offer another.
  - Avoid the Windows logo key: Windows adds new logo-key shortcuts over time.
  - By default, ignore the hotkey while a full-screen app runs, and offer an override.
  - Basis: T1 (S68, S30), T4 (C1), T1 for one vendor (S65). *(Windows for the details)*
- **W3. Open ready to act.** Put the focus in the input, preselect the likely item, and skip splash screens. Decide what reopening restores: the last query and selection, or a fresh start after a timeout. If the old query is kept, select it, so the first keystroke replaces it. Basis: book (B1, B2), T1 for one vendor (S65).

## Focus and z-order

- **W4. Take the focus only because the user just acted** (the hotkey, a launch, a click), never because a background event fired.
  - A window the user opened may take the focus once, and only if it shows within about 5 s.
  - A window that a program opened shows without focus, with no default button and no access keys.
  - To ask for attention, flash the taskbar button.
  - Never work around the foreground lock, for example by attaching thread input.
  - Basis: T1 (S30, S38), T4 (C4, C5, C8, C2). *(Windows for the details)*
- **W5. A helper window never takes the focus.** *(Windows)* Give it `WS_EX_NOACTIVATE`, and return `MA_NOACTIVATE` from `WM_MOUSEACTIVATE`. Show and move it with `SWP_NOACTIVATE`. The user's typing then stays in the target app. Basis: T1 (S14, S15, S16), T4 (C4).
- **W6. An attached window is not always-on-top.** *(Windows)* Keep it just above its target window in the z-order, and topmost only while the target is the foreground window.
  - Within one process, make the helper an owned window of the target: an owned window always stays above its owner.
  - Across processes, the docs neither allow nor forbid ownership. It is reported to join the two input queues, so a hung target can hang the helper. Manage the z-order yourself instead.
  - A click inside the target raises it with no event for the helper *(observed)*, and Windows promises no reorder event for top-level windows. Re-check the order on a timer, and on foreground and location events.
  - Never try to be more topmost than other topmost windows. Two programs that try will fight.
  - Basis: T1 (S17, S16, S18), T4 (T4a, C7), observed.
- **W7. An attached window follows its target.** It moves, hides and closes with the target. A popup opened from it closes when the target closes or changes place. Even an owned window is only destroyed and minimized with its owner. It does not follow a move, and it stays visible when the owner is hidden, so handle both. Basis: T1 (S17, S19).
- **W13. A helper that moves a dialog to another app's place acts again on the user's return from that app.** For example, a file dialog jumps to the folder of the file manager. The user opens the dialog, goes to the file manager to find the folder, and comes back. A helper that acts only on the first show of the dialog misses this common flow. The way back can pass through the dialog's owner window, so "the window in front just before" is not enough. If the source app comes to the front, set a flag. On the next activation of the dialog, act and clear the flag. Basis: observed.

## Lifetime and state

- **W8. Run as a single instance.** A second launch passes its arguments to the first instance and brings it forward. On Windows, the second process lets the first take the foreground. Basis: T1 (S76), T4 (C4).
- **W9. Save a window's monitor, size, position and maximized state, and restore them.**
  - If that monitor is gone, fall back in this order: the same monitor, then shrink to fit, then move toward the top left, then the default place.
  - Restore in work-area coordinates, not screen coordinates, or the window drifts off screen.
  - A transient window opens by default on the monitor with the pointer. Let the user choose the primary monitor, the active window's monitor, or the last position.
  - Basis: T1 (S38, S53, S64), T1 for one vendor (S66), T4 (C6).
- **W10. Handle per-monitor DPI.** *(Windows)*
  - Declare Per-Monitor v2 awareness, and lay out again on every `WM_DPICHANGED`, using the rectangle it suggests.
  - Never cache the DPI or font sizes, and reload bitmaps at the new DPI.
  - Basis: T1 (S46, S77), T1 for one vendor (S67).

## First run, settings and startup

- **W11. Ship good defaults and few settings, and keep optional features off until the user turns them on.**
  - Keep first run short and skippable, and never repeat it.
  - Ask for a permission when its feature is first used.
  - Keep setup in the normal settings window. On macOS, open settings with Cmd-, and reopen the last pane.
  - Basis: T1 (S33, S53, S54, S55, S64), T1 for one vendor (S71).
- **W12. Start on login only when the user chose it, and close fully when they quit.**
  - Make "start on login" a visible setting.
  - A window's close button does not leave the app running in the tray, unless the tray is the app's purpose and the user knows.
  - Basis: T1 (S64); the opt-in part follows from W11 (no source says it outright).
