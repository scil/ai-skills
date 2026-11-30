# Binding: Win32 desktop apps that work with other apps' windows

How the tree's nodes show up in a Windows desktop program that reads or drives the windows of other processes. Examples are messages, window texts, COM calls into Explorer, hooks and simulated input. If a plan calls `SendMessage*`, `PostMessage`, `SendInput`, `GetWindowText`, `FindWindow` or `EnumWindows` on another process's window, load this file. Checked against Windows 11 (2026-11).

Each entry: **shows up as** · **look for** · **fix**.

## S · Scenarios

**S6.1: a refused query to another app read as "that app is not there".**
- *Shows up as:* the target app runs as administrator, and the tool does not. UIPI (User Interface Privilege Isolation) drops most messages from a lower to a higher integrity level. This includes `WM_USER` and app-defined messages. `SendMessageTimeoutW` returns 0, and the code reads 0 as "no answer". The feature then sees no folder, no selection or no window in that app. No error shows. Simulated input (`SendInput`) to that window is dropped too.
- *Look for:* a cross-process `SendMessage*` whose failure branch returns an empty value. No log line that tells "refused" from "absent". A test plan that runs the target app only at the normal level.
- *Fix:* name both levels in the plan, and test the administrator level. Where a path needs no message, read through it. For example, `GetWindowTextW` on another process's window returns the text that the system stores, and UIPI does not block it. Log the refusal apart from the empty result. If no such path exists, tell the user that the target runs as administrator.
