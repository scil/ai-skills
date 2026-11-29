# Research record: desktop UI rules and their sources

- Method: `tiered-research`, paths *Verify claims* (part 1) and *Research a question* (part 2).
- Decision it serves: which rules of this skill rest on platform owners' guidance, studies, books or only on observation; and which published rules for desktop utilities the skill should hold.
- Corpora:
  - Microsoft Learn: the Windows 7 desktop UX guide, the Win32 API reference, Windows app design (Fluent), and the PowerToys docs.
  - Apple Human Interface Guidelines (macOS parts), the GNOME HIG and the KDE HIG.
  - The Raycast and Alfred extension docs, and the Electron, Tauri and Qt docs.
  - Peer-reviewed HCI studies: pointing, menus, adaptive lists, response time and habituation.
  - Books: *About Face*, *Designing Interfaces*, *GUI Bloopers 2.0*, *Designing with the Mind in Mind*, *The Humane Interface*, *The Design of Everyday Things*, *Don't Make Me Think*.
  - Raymond Chen's *The Old New Thing*, and Nielsen Norman Group.
- Queries: by topic, per corpus (keyboard, tooltips, notifications, tray, dialogs, errors, text, layout, DPI, window state, accessibility, motion, first run, launchers, focus).
- Checked: 2026-11-29. gate-days: 30.
- Next re-check: 2026-12-29.

Tags and IDs are explained in [`patterns.md`](patterns.md). How the sources were read:
- Apple's pages were read through their JSON data and summarized. KDE and GNOME pages were read through summaries.
- The books were not opened. Their principles come from the publishers' pages and well-known chapter topics.
- The Windows 7 guide is frozen, and each of its pages says so. No current Microsoft page replaces its tray and notification rules.

## Part 1: verdicts on the first 16 rules

These rules were first written on 2026-11-29 from one app's work, then checked here.

| Rule | Verdict | Sources | What the sources say |
|---|---|---|---|
| L1 name only | PARTLY | S1, S2, S3 | Apple shows only titles in rows. Windows puts the name first and the details in an infotip or a status area. Windows' Details view shows the details as columns. |
| L2 icon column | PARTLY | S4, S5, S6 | Apple: every item in a group has an icon, or none does. WinUI menu icons are 16×16. "Scan anchor" as a reason: NOT FOUND. |
| L3 disambiguator | NOT FOUND in Microsoft, Apple or GNOME | S1, S4, S63 | Closest: Apple truncates in the middle. KDE: no duplicate labels in one window. |
| L4 row rhythm | PARTLY | S2, S3 | Full-row select, and a height that shows whole items. Fixed height and no gaps: NOT FOUND. |
| L5 max height | PARTLY | S6, S2 | A Win32 menu scrolls past a maximum height. Its default is the screen height, not the work area. |
| M1 own surface | PARTLY | S7 | Flyouts are raised, with a shadow and a 1 px stroke. The inset: NOT FOUND. |
| M2 placement | PARTLY | S8, S9, S10 | Popups avoid covering their anchor and move when they do not fit. The work area as the bound: not stated. |
| M3 cascade | PARTLY | S3, S11, S5, S4, S12, T2a, T2b | Opens after the system show delay. Depth and item limits come from S12, S5 and S4. Row alignment and closing rules: NOT FOUND. |
| M4 choice closes cascade | PARTLY | S3, S10, S13 | Menus and popovers close on a choice; no source says every level does. |
| W5 never take focus | CONFIRMED, refined | S14, S15, S16 | `WS_EX_NOACTIVATE`, plus `MA_NOACTIVATE` from `WM_MOUSEACTIVATE`, plus `SWP_NOACTIVATE`. |
| W6 not always-on-top | PARTLY, refined | S17, S16, S18, T4a | Owned windows stay above their owner. Cross-process ownership: undocumented, and reported to join input queues. No reorder event for top-level windows. |
| W7 follows target | PARTLY, refined | S17, S19 | An owned window is destroyed and minimized with its owner. It does not follow a move or hide when the owner hides. |
| V1 quiet | PARTLY | S20, S21, S22, S23 | Accent used sparingly; follow the user's theme and the system font. Flat buttons and host greys: NOT FOUND. |
| V2 drawn shadow | PARTLY, refined | S24, S25, S26 | Per-pixel alpha loses system corners. Only alpha-0 pixels pass clicks. `CS_DROPSHADOW` exists for short-lived windows. |
| T1 guard clicks | CONFIRMED, refined | S27, S28 | The idle time is per session and is reset by injected input. `WindowFromPoint` skips hidden and disabled windows. |
| T2 placement tests | CONFIRMED (work area); test practice NOT FOUND in T1 | S29, S11 | Each monitor's work area comes from `GetMonitorInfo`, and it can be negative. |

## Part 2: rules absorbed from published sources

Each rule names its sources in its topic file. Where the sources agree, disagree, or rest on one vendor:

- **Agree across platforms:**
  - keyboard reach and Tab order (I1, I2), Enter and Esc (I3);
  - tooltips only for names (F4);
  - notify rarely, never for adverts (F6);
  - confirm only risky actions, prefer undo (F13);
  - errors as problem, cause and fix (F15);
  - restore window state (W9);
  - accessible names and contrast (V5).
- **Platforms differ, and the rule says how:**
  - shortcut modifiers (I5);
  - capitalization (F17);
  - confirmation button order (F14);
  - removing or disabling menu items that don't apply (F10);
  - spacing units (V3).
- **One vendor only** (T1 for its own product, an example for others): the launcher behaviours from PowerToys Command Palette, Raycast and Alfred (L10, L12, L13, W2, W3, M5).
- **Studies:**
  - pointing at edges (I7);
  - split menus, no on-the-fly reordering, recent lists (L7, L8, L9);
  - list length (L6), pie menus (M6), steering (M7);
  - progress feedback (F2), and habituation to repeated dialogs (F13).
- **Books only:** posture (W1), open ready to act (W3), modes (I9, I10), visible state (F12).
- **Corrected while researching:** the 0.1, 1 and 10 s limits come from Miller 1968 and Card, Robertson and Mackinlay 1991, not from the 1983 book by Card, Moran and Newell.
- **Left out as unverified** (cited from memory, not found online): Sellen et al. 1992 on held-key modes; Lane et al. 2005 on shortcut adoption; Landauer and Nachbar 1985 on menu breadth; Wiedenbeck 1999 on icon labels; Mitchell and Shneiderman 1989; Kurtenbach and Buxton 1993 on the 8-item pie limit; a 400 ms menu-delay default.

## Gaps

- **No source at all:**
  - L3, the row alignment and closing parts of M3, the inset in M1, and flat buttons in V1. These rest on observation in one app.
  - Bars attached to other apps' windows: no platform covers them.
  - Global hotkeys for launchers: Windows 7 only says not to make any.
  - Asking before "start on login": no source says it outright.
- **Not yet checked:**
  - The Apple figures for target size, font size and padding (from summaries).
  - The KDE font-size test.
  - The Fluent keyboard-accelerator, access-key, dialog and toast pages.
  - The Fluent 2 site and the AppKit `NSPanel` docs.
  - GNOME's spacing and pointer pages, and the macOS menu-bar-extra details.
- **Thin evidence:**
  - Accessibility of custom-drawn virtual lists: only the `WM_GETOBJECT` basics.
  - V8 (native feel): only blogs.
  - Ranking by recency, frequency or both: no study settles it.

## Sources

| id | kind | source | source-date | checked |
|---|---|---|---|---|
| S1 | T1-vendor | https://developer.apple.com/design/human-interface-guidelines/lists-and-tables | change log 2023-06-21 | 2026-11-29 |
| S2 | T1-vendor | https://learn.microsoft.com/en-us/windows/win32/uxguide/ctrl-list-views | 2020-10-20 | 2026-11-29 |
| S3 | T1-vendor | https://learn.microsoft.com/en-us/windows/win32/menurc/about-menus | 2018-05-31 | 2026-11-29 |
| S4 | T1-vendor | https://developer.apple.com/design/human-interface-guidelines/menus | change log to 2026-06-08 | 2026-11-29 |
| S5 | T1-vendor | https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/menus | 2026-10-13 | 2026-11-29 |
| S6 | T1-vendor | https://learn.microsoft.com/en-us/windows/win32/api/winuser/ns-winuser-menuinfo | 2018-12-05 | 2026-11-29 |
| S7 | T1-vendor | https://learn.microsoft.com/en-us/windows/apps/design/signature-experiences/layering | updated 2026-02-19 | 2026-11-29 |
| S8 | T1-vendor | https://learn.microsoft.com/en-us/windows/win32/api/winuser/nf-winuser-trackpopupmenuex | 2018-12-05 | 2026-11-29 |
| S9 | T1-vendor | https://learn.microsoft.com/en-us/windows/windows-app-sdk/api/winrt/microsoft.ui.xaml.controls.primitives.flyoutplacementmode | undated living page | 2026-11-29 |
| S10 | T1-vendor | https://developer.apple.com/design/human-interface-guidelines/popovers | undated living page | 2026-11-29 |
| S11 | T1-vendor | https://learn.microsoft.com/en-us/windows/win32/api/winuser/nf-winuser-systemparametersinfow | updated 2025-07-01 | 2026-11-29 |
| S12 | T1-vendor | https://learn.microsoft.com/en-us/windows/win32/uxguide/cmd-menus ; https://developer.gnome.org/hig/patterns/controls/menus.html | 2022-01-25 ; undated living page | 2026-11-29 |
| S13 | T1-vendor | https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/dialogs-and-flyouts/flyouts | 2025-02-26 | 2026-11-29 |
| S14 | T1-vendor | https://learn.microsoft.com/en-us/windows/win32/winmsg/extended-window-styles | 2025-07-14 | 2026-11-29 |
| S15 | T1-vendor | https://learn.microsoft.com/en-us/windows/win32/api/winuser/nf-winuser-createwindowexw | updated 2025-07-08 | 2026-11-29 |
| S16 | T1-vendor | https://learn.microsoft.com/en-us/windows/win32/api/winuser/nf-winuser-setwindowpos | updated 2025-07-01 | 2026-11-29 |
| S17 | T1-vendor | https://learn.microsoft.com/en-us/windows/win32/winmsg/window-features | updated 2026-02-21 | 2026-11-29 |
| S18 | T1-vendor | https://learn.microsoft.com/en-us/windows/win32/winauto/event-constants | 2025-07-14 | 2026-11-29 |
| S19 | T1-vendor | https://developer.apple.com/design/human-interface-guidelines/panels | undated living page | 2026-11-29 |
| S20 | T1-vendor | https://learn.microsoft.com/en-us/windows/apps/design/signature-experiences/color | 2026-10-13 | 2026-11-29 |
| S21 | T1-vendor | https://learn.microsoft.com/en-us/windows/apps/design/signature-experiences/typography | updated 2026-07-14 | 2026-11-29 |
| S22 | T1-vendor | https://developer.apple.com/design/human-interface-guidelines/color | undated living page | 2026-11-29 |
| S23 | T1-vendor | https://developer.gnome.org/hig/guidelines/ui-styling.html | undated living page | 2026-11-29 |
| S24 | T1-vendor | https://learn.microsoft.com/en-us/windows/apps/desktop/modernize/ui/apply-rounded-corners | 2026-07-07 | 2026-11-29 |
| S25 | T1-vendor | https://learn.microsoft.com/en-us/windows/win32/winmsg/window-class-styles | 2025-07-14 | 2026-11-29 |
| S26 | T1-vendor | https://learn.microsoft.com/en-us/windows/win32/api/dwmapi/nf-dwmapi-dwmextendframeintoclientarea | updated 2024-08-14 | 2026-11-29 |
| S27 | T1-vendor | https://learn.microsoft.com/en-us/windows/win32/api/winuser/nf-winuser-getlastinputinfo | updated 2025-07-01 | 2026-11-29 |
| S28 | T1-vendor | https://learn.microsoft.com/en-us/windows/win32/api/winuser/nf-winuser-windowfrompoint | updated 2025-07-01 | 2026-11-29 |
| S29 | T1-vendor | https://learn.microsoft.com/en-us/windows/win32/api/winuser/ns-winuser-monitorinfo | updated 2024-02-22 | 2026-11-29 |
| S30 | T1-vendor | https://learn.microsoft.com/en-us/windows/win32/uxguide/inter-keyboard | 2020-10-20 (Windows 7 guide) | 2026-11-29 |
| S31 | T1-vendor | https://learn.microsoft.com/en-us/windows/win32/uxguide/ctrl-tooltips-and-infotips | 2020-10-20 | 2026-11-29 |
| S32 | T1-vendor | https://learn.microsoft.com/en-us/windows/win32/uxguide/mess-notif | 2020-10-20 | 2026-11-29 |
| S33 | T1-vendor | https://learn.microsoft.com/en-us/windows/win32/uxguide/winenv-notification | 2020-10-20 | 2026-11-29 |
| S34 | T1-vendor | https://learn.microsoft.com/en-us/windows/win32/uxguide/mess-confirm | 2020-10-20 | 2026-11-29 |
| S35 | T1-vendor | https://learn.microsoft.com/en-us/windows/win32/uxguide/mess-error | 2022-01-11 | 2026-11-29 |
| S36 | T1-vendor | https://learn.microsoft.com/en-us/windows/win32/uxguide/text-ui | 2020-10-20 | 2026-11-29 |
| S37 | T1-vendor | https://learn.microsoft.com/en-us/windows/win32/uxguide/vis-layout | 2020-10-20 | 2026-11-29 |
| S38 | T1-vendor | https://learn.microsoft.com/en-us/windows/win32/uxguide/win-window-mgt | 2020-10-20 | 2026-11-29 |
| S39 | T1-vendor | https://learn.microsoft.com/en-us/windows/win32/uxguide/progress-bars | 2020-10-20 | 2026-11-29 |
| S40 | T1-vendor | https://learn.microsoft.com/en-us/windows/apps/design/basics/content-basics | 2026-10-13 | 2026-11-29 |
| S41 | T1-vendor | https://learn.microsoft.com/en-us/windows/apps/design/signature-experiences/motion | 2024-07-24 | 2026-11-29 |
| S42 | T1-vendor | https://learn.microsoft.com/en-us/windows/apps/design/accessibility/high-contrast-themes | 2026-08-29 | 2026-11-29 |
| S43 | T1-vendor | https://learn.microsoft.com/en-us/windows/apps/design/accessibility/accessible-text-requirements | 2026-08-21 | 2026-11-29 |
| S44 | T1-vendor | https://learn.microsoft.com/en-us/windows/apps/design/accessibility/basic-accessibility-information | 2026-08-29 | 2026-11-29 |
| S45 | T1-vendor | https://learn.microsoft.com/en-us/windows/apps/develop/input/guidelines-for-targeting | 2026-11-16 | 2026-11-29 |
| S46 | T1-vendor | https://learn.microsoft.com/en-us/windows/win32/hidpi/high-dpi-desktop-application-development-on-windows | 2026-09-10 | 2026-11-29 |
| S47 | T1-vendor | https://developer.apple.com/design/human-interface-guidelines/keyboards | 2025-06-09 | 2026-11-29 |
| S48 | T1-vendor | https://developer.apple.com/design/human-interface-guidelines/the-menu-bar | 2025-06-09 | 2026-11-29 |
| S49 | T1-vendor | https://developer.apple.com/design/human-interface-guidelines/accessibility | 2025-06-09 | 2026-11-29 |
| S50 | T1-vendor | https://developer.apple.com/design/human-interface-guidelines/motion | 2025-09-09 | 2026-11-29 |
| S51 | T1-vendor | https://developer.apple.com/design/human-interface-guidelines/writing | 2025-12-16 | 2026-11-29 |
| S52 | T1-vendor | https://developer.apple.com/design/human-interface-guidelines/alerts | 2024-02-02 | 2026-11-29 |
| S53 | T1-vendor | https://developer.apple.com/design/human-interface-guidelines/launching | 2024-06-10 | 2026-11-29 |
| S54 | T1-vendor | https://developer.apple.com/design/human-interface-guidelines/settings | 2024-06-10 | 2026-11-29 |
| S55 | T1-vendor | https://developer.apple.com/design/human-interface-guidelines/onboarding | 2024-06-10 | 2026-11-29 |
| S56 | T1-vendor | https://developer.apple.com/design/human-interface-guidelines/managing-notifications | undated | 2026-11-29 |
| S57 | T1-vendor | https://developer.gnome.org/hig/guidelines/keyboard.html | undated living page | 2026-11-29 |
| S58 | T1-vendor | https://developer.gnome.org/hig/guidelines/writing-style.html | undated living page | 2026-11-29 |
| S59 | T1-vendor | https://developer.gnome.org/hig/patterns/feedback/notifications.html | undated living page | 2026-11-29 |
| S60 | T1-vendor | https://developer.gnome.org/hig/patterns/feedback/toasts.html | undated living page | 2026-11-29 |
| S61 | T1-vendor | https://develop.kde.org/hig/status_changes/ | undated living page | 2026-11-29 |
| S62 | T1-vendor | https://develop.kde.org/hig/text_and_labels/ | undated living page | 2026-11-29 |
| S63 | T1-vendor | https://develop.kde.org/hig/accessibility/ | undated living page | 2026-11-29 |
| S64 | T1-vendor | https://develop.kde.org/hig/simple_by_default/ | undated living page | 2026-11-29 |
| S65 | T1-vendor (PowerToys; T3 elsewhere) | https://learn.microsoft.com/en-us/windows/powertoys/command-palette/settings | 2026-10-14 | 2026-11-29 |
| S66 | T1-vendor (PowerToys; T3 elsewhere) | https://learn.microsoft.com/en-us/windows/powertoys/command-palette/overview | undated | 2026-11-29 |
| S67 | T1-vendor (PowerToys; T3 elsewhere) | https://github.com/microsoft/PowerToys/blob/main/doc/devdocs/development/guidelines.md | undated | 2026-11-29 |
| S68 | T1-vendor | https://learn.microsoft.com/en-us/windows/win32/api/winuser/nf-winuser-registerhotkey | undated | 2026-11-29 |
| S69 | T1-vendor (Raycast) | https://developers.raycast.com/api-reference/user-interface/actions | undated | 2026-11-29 |
| S70 | T1-vendor (Raycast) | https://developers.raycast.com/information/best-practices | undated | 2026-11-29 |
| S71 | T1-vendor (Raycast) | https://developers.raycast.com/basics/prepare-an-extension-for-store | undated | 2026-11-29 |
| S72 | T1-vendor (Alfred) | https://www.alfredapp.com/help/kb/understanding-result-ordering/ | undated | 2026-11-29 |
| S73 | T1-vendor (Alfred) | https://www.alfredapp.com/help/workflows/inputs/script-filter/json/ | undated | 2026-11-29 |
| S74 | T1-vendor (Electron) | https://www.electronjs.org/docs/latest/api/browser-window | undated | 2026-11-29 |
| S75 | T1-vendor (Electron) | https://www.electronjs.org/docs/latest/api/tray | undated | 2026-11-29 |
| S76 | T1-vendor (Tauri) | https://docs.rs/crate/tauri-plugin-single-instance/2.4.2/source/README.md ; https://v2.tauri.app/plugin/autostart/ | 2.4.2 ; undated | 2026-11-29 |
| S77 | T1-vendor (Qt) | https://doc.qt.io/qt-6/highdpi.html | Qt 6, undated | 2026-11-29 |
| S78 | T1-vendor | https://learn.microsoft.com/en-us/windows/win32/winauto/handling-the-wm-getobject-message | undated | 2026-11-29 |
| S79 | T1-vendor | https://learn.microsoft.com/en-us/windows/win32/winauto/high-contrast-parameter | undated | 2026-11-29 |
| C1 | T4-report (weight) | https://devblogs.microsoft.com/oldnewthing/20071130-00/?p=24333 | 2007-11-30 | 2026-11-29 |
| C2 | T4-report (weight) | https://devblogs.microsoft.com/oldnewthing/20080801-00/?p=21393 | 2008-08-01 | 2026-11-29 |
| C3 | T4-report (weight) | https://devblogs.microsoft.com/oldnewthing/20081203-00/?p=19983 | 2008-12-03 | 2026-11-29 |
| C4 | T4-report (weight) | https://devblogs.microsoft.com/oldnewthing/20090220-00/?p=19083 | 2009-02-20 | 2026-11-29 |
| C5 | T4-report (weight) | https://devblogs.microsoft.com/oldnewthing/20090226-00/?p=19013 | 2009-02-26 | 2026-11-29 |
| C6 | T4-report (weight) | https://devblogs.microsoft.com/oldnewthing/20090511-00/?p=18303 | 2009-05-11 | 2026-11-29 |
| C7 | T4-report (weight) | https://devblogs.microsoft.com/oldnewthing/20110310-00/?p=11253 ; https://devblogs.microsoft.com/oldnewthing/20101125-00/?p=12203 | 2011-03-10 ; 2010-11-25 | 2026-11-29 |
| C8 | T4-report (weight) | https://devblogs.microsoft.com/oldnewthing/20110613-00/?p=10443 | 2011-06-13 | 2026-11-29 |
| C9 | T4-report (weight) | Raymond Chen, "Beware the Balloon", TechNet Magazine: https://technet.microsoft.com/ko-kr/library/ff808316.aspx | about 2010 | 2026-11-29 |
| T4a | T4-report (weight) | https://devblogs.microsoft.com/oldnewthing/20130412-00/?p=4683 | 2013-04-12 | 2026-11-29 |
| N1 | T4-report (weight) | https://www.nngroup.com/articles/ten-usability-heuristics/ | 1994-04-24, reviewed 2024-01-30 | 2026-11-29 |
| N2 | T4-report (weight) | https://www.nngroup.com/articles/response-times-3-important-limits/ | 1993 | 2026-11-29 |
| N3 | T4-report (weight) | https://www.nngroup.com/articles/ui-accelerators/ | undated | 2026-11-29 |
| N4 | T4-report (weight) | https://www.nngroup.com/articles/indicators-validations-notifications/ | undated | 2026-11-29 |
| B1 | book | Cooper, Reimann, Cronin, Noessel, *About Face*, 4th ed., Wiley, 2014, ISBN 978-1-118-76657-6 | 2014 | 2026-11-29 |
| B2 | book | Tidwell, Brewer, Valencia, *Designing Interfaces*, 3rd ed., O'Reilly: https://www.oreilly.com/library/view/designing-interfaces-3rd/9781492051954 | 2020 | 2026-11-29 |
| B3 | book | Johnson, *GUI Bloopers 2.0*, Morgan Kaufmann: https://shop.elsevier.com/books/gui-bloopers-20/johnson/978-0-12-370643-0 | 2007 | 2026-11-29 |
| B4 | book | Johnson, *Designing with the Mind in Mind*, 3rd ed.: https://shop.elsevier.com/books/designing-with-the-mind-in-mind/johnson/9780128182024 | 2020 | 2026-11-29 |
| B5 | book | Raskin, *The Humane Interface*, Addison-Wesley: https://informit.com/store/humane-interface-new-directions-for-designing-interactive-9780201379372 | 2000 | 2026-11-29 |
| B6 | book | Norman, *The Design of Everyday Things*, revised ed., Basic Books: https://jnd.org/the-design-of-everyday-things-revised-and-expanded/ | 2013 | 2026-11-29 |
| B7 | book | Krug, *Don't Make Me Think, Revisited*, 3rd ed., New Riders: https://www.sensible.com/buythebook.html | 2014 | 2026-11-29 |
| R-Fitts | T2-research | Fitts, J. Exp. Psych. 47(6), doi:10.1037/h0055392 | 1954 | 2026-11-29 |
| R-Walker | T2-research | Walker & Smelcer, CHI 1990, pp. 221–226 | 1990 | 2026-11-29 |
| R-Appert | T2-research | Appert, Chapuis, Beaudouin-Lafon, AVI 2008, doi:10.1145/1385569.1385590 | 2008 | 2026-11-29 |
| R-Callahan | T2-research | Callahan et al., CHI 1988, pp. 95–100 | 1988 | 2026-11-29 |
| R-KurtBux | T2-research | Kurtenbach & Buxton, CHI 1994, doi:10.1145/191666.191759 | 1994 | 2026-11-29 |
| R-Accot | T2-research | Accot & Zhai, CHI 1997 (extended abstract doi:10.1145/1120212.1120376) | 1997 | 2026-11-29 |
| R-Hick | T2-research | Hick, QJEP 4(1), doi:10.1080/17470215208416600 | 1952 | 2026-11-29 |
| R-Hyman | T2-research | Hyman, J. Exp. Psych. 45(3), doi:10.1037/h0056940 | 1953 | 2026-11-29 |
| R-Cockburn | T2-research | Cockburn, Gutwin, Greenberg, CHI 2007, doi:10.1145/1240624.1240723 | 2007 | 2026-11-29 |
| R-Sears | T2-research | Sears & Shneiderman, TOCHI 1(1), doi:10.1145/174630.174632 | 1994 | 2026-11-29 |
| R-Findlater04 | T2-research | Findlater & McGrenere, CHI 2004, doi:10.1145/985692.985704 | 2004 | 2026-11-29 |
| R-Gajos | T2-research | Gajos et al., AVI 2006, pp. 201–208 | 2006 | 2026-11-29 |
| R-Findlater09 | T2-research | Findlater et al., CHI 2009, doi:10.1145/1518701.1518956 | 2009 | 2026-11-29 |
| R-Greenberg | T2-research | Greenberg & Witten, IJMMS, doi:10.1006/imms.1993.1065 | 1993 | 2026-11-29 |
| R-Tauscher | T2-research | Tauscher & Greenberg, IJHCS 47 | 1997 | 2026-11-29 |
| R-Miller | T2-research | Miller, AFIPS Fall Joint Computer Conference | 1968 | 2026-11-29 |
| R-CardRM | T2-research | Card, Robertson, Mackinlay, CHI 1991 | 1991 | 2026-11-29 |
| R-Myers | T2-research | Myers, CHI 1985, pp. 11–17: https://www.cs.cmu.edu/~bam/papers/percentdoneCHI85.pdf | 1985 | 2026-11-29 |
| R-Harrison | T2-research | Harrison et al., UIST 2007, pp. 115–118 | 2007 | 2026-11-29 |
| R-Grossman | T2-research | Grossman, Dragicevic, Balakrishnan, CHI 2007, doi:10.1145/1240624.1240865 | 2007 | 2026-11-29 |
| R-Anderson | T2-research | Anderson et al., CHI 2015 (habituation to security warnings) | 2015 | 2026-11-29 |
| R-Vance | T2-research | Vance et al., CHI 2017 (habituation to security warnings) | 2017 | 2026-11-29 |
| T2a | T2-research | Kobayashi & Igarashi, UIST 2003: https://www-ui.is.s.u-tokyo.ac.jp/~takeo/papers/uist2003.pdf | 2003 | 2026-11-29 |
| T2b | T2-research | Ahlström, CHI 2005 (abstract only): https://scilit.com/publications/63a24ddf81d1750692e40f6e1eb358db | 2005 | 2026-11-29 |
