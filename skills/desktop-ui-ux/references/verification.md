# Verification

Index and tags: [`patterns.md`](patterns.md).

- **T1. Guard every scripted click.**
  - Before a test, check that the owner has been idle for a while. Read the idle time before the test injects any input, because injected input resets it.
  - Right before each click, check that the window under the point belongs to the process under test. The check skips hidden and disabled windows.
  - If a check fails, click nothing.
  - The commands and helpers are in the AI-Obsidian vault note "Windows mouse buttons and hotkeys", section "Guard every scripted click".
  - Basis: observed, T1 (S27, S28).
- **T2. Test the placement math in unit tests**: the left and right flip, opening upward, the taskbar edge, and a secondary monitor whose work area has negative coordinates. Take the work area from the monitor under the anchor (on Windows, `GetMonitorInfo`), not from the primary monitor. Then check the common case in the running app. Basis: T1 (S29, S11), observed.
- **T3. Test with the keyboard alone**: open, move, run and close every window without the mouse, and check that the focus is always visible. Basis: T1 (S63, S30).
- **T4. Test on two monitors with different scale factors.** Move the windows between them, and change which monitor is primary. Basis: T1 (S46, S67).
- **T5. Test with a contrast theme, a larger text size and animations off**, and with a screen reader on a custom-drawn list. Basis: T1 (S42, S43, S63, S78).
