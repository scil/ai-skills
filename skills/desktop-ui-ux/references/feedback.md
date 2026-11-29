# Feedback, messages and wording

Index and tags: [`patterns.md`](patterns.md).

## Timing

- **F1. Answer every input visibly within 0.1 s** (a press, a hover, a popup appearing, a list updating as the user types). Animations must not push the result past that. About 1 s keeps the user's flow, and about 10 s is the limit of attention. Basis: T4 (N2), which cites R-Miller and R-CardRM.
- **F2. Give feedback by duration.**
  - Under about 2 s: none needed.
  - Up to about 5 s: a busy pointer or an activity indicator, in place.
  - Longer: a progress bar with a Cancel button.
  - Over about 2 minutes in the background: a notification when done.
  - Progress never goes backwards and never takes the focus. KDE puts the threshold for an indicator at 1 s.
  - Basis: T1 (S39, S64), T2 (R-Myers, R-Harrison).
- **F3. Show the window at once and fill it as data arrives.** Create the window hidden and show it once rendered, or give it a background colour, so no blank frame flashes. Show a loading state, not a "No results" state that flickers before the data lands. Basis: T1 for each vendor (S70, S71, S74).

## Tooltips

- **F4. Use a tooltip to name an icon-only control.** Never use one for essential, error, status or interactive content. Show it on keyboard focus as well as on hover. An icon-only control also needs an accessible name (V5). Basis: T1 (S31, S62, S63), book (B3).
- **F5. Keep the system tooltip timing and keep tips short.**
  - Windows: about 0.5 s before the first tip, 0.1 s between neighbours, gone after 5 s. Derive any custom value from the system hover time.
  - Wording: about 5 words, no final period, the shortcut in parentheses, for example "Print (Ctrl+P)".
  - Place the tip beside the object, not over it or over the next item.
  - Basis: T1 (S31, S58, S62).

## Notifications and tray icons

- **F6. Notify only for background events that are useful and can be ignored.**
  - Never notify for a feature advert.
  - Report success only if the user is waiting for it, or after a recent failure.
  - Nothing while a full-screen app runs.
  - Critical events go to a dialog instead.
  - Basis: T1 (S32, S59, S61, S56), T4 (C9).
- **F7. Limit how often you notify, and withdraw stale notifications.**
  - Windows: a problem the user must solve, once a day. An optional task, at most 3 times.
  - Delay a failure that may fix itself.
  - Clicking a notification opens a window; it never runs the action directly.
  - Basis: T1 (S32, S59).
- **F8. Use a tray or menu-bar icon only for status, or for a feature with no window.** Let users hide it, and never depend on it being visible. Offer the same features somewhere else too. Basis: T1 (S33, S61, S48).
- **F9. Tray clicks.** *(Windows)*
  - Act on mouse-up.
  - A left click shows what users want most, for example a light popup that closes on an outside click.
  - A double-click runs the bold default command.
  - A right-click shows the context menu.
  - Basis: T1 (S33, S75).
- **F10. Tray menu contents.** *(Windows)*
  - Order: Open (bold) first. Then toggles with check marks (suspend, notification choices, show icon). Then Options. Exit comes last.
  - Remove items that don't apply instead of disabling them. Apple menus do the opposite: disable, don't hide.
  - No About item, unless the app has no window.
  - Basis: T1 (S33, S4).
- **F11. Keep the tray icon calm.** One small status overlay at the bottom right. No flashing, no long animations, no rapid changes. The hover text gives the name and a short status. Basis: T1 (S33, S75).
- **F12. Show the utility's state where the user looks** (on or off, busy, recording), so the user never has to guess. Basis: book (B6), T4 (N1).
- **F19. Let users recognize rather than remember**: keep recent items, options and shortcuts on screen instead of asking users to recall them. Basis: T4 (N1), book (B4, which grounds it in memory research).

## Confirmations and errors

- **F13. Confirm only risky, irreversible or surprising actions; otherwise prevent the error or offer undo.** Remove a confirmation if users would give the same answer almost every time. Repeated dialogs get clicked through without being read. After a destructive action, show a toast with an Undo button. Basis: T1 (S34, S52, S60), T2 on habituation (R-Anderson, R-Vance; both studied security warnings), book (B5).
- **F14. Label confirmation buttons with specific verbs, not OK and Cancel.** Button order follows the platform. Windows puts the action first, then the refusal, then Cancel. macOS puts the likely choice on the trailing side, and its cancel button is always "Cancel". Basis: T1 (S34, S52).
- **F15. Write an error as the problem, the cause and the fix, in plain words, with no blame.**
  - Show it near the problem.
  - Keep the bad input, and move the focus to it.
  - Disable an impossible action and say why.
  - Basis: T1 (S35, S51, S61), T4 (N1).
- **F16. Use the lightest surface that does the job**: an inline message, then a status line or a toast, then a notification, and a modal dialog last. Show success by changing the element itself. Basis: T1 (S35, S32, S61, S60), T4 (N4).

## Wording

- **F17. Follow each platform's capitalization for each element.** They differ:
  - Windows 7 guide: title case for titles only.
  - Fluent: sentence case everywhere.
  - macOS: title case for menu items.
  - GNOME: header caps for buttons, menus, tooltips and titles.
  - KDE: sentence case for sentences, tooltips and check boxes.
  - Basis: T1 (S36, S21, S4, S58, S62).
- **F18. Start buttons and commands with a specific verb.**
  - Add "…" only when the command asks for more input.
  - No final period on labels.
  - Leave room for translation: about 30% more, and up to double for short strings.
  - Never build a sentence from fragments.
  - Basis: T1 (S36, S51, S58, S62).
