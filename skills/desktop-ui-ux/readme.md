# desktop-ui-ux — where the rules came from

Created on 2026-11-29 from the Selection Bar work (`E:\GitHub\scil\selection-bar`, a Rust app on the nsh UI toolkit). That work added a folder bar under file dialogs, a list of folders, and a panel attached to other apps' title bars. The app's own values and workarounds are in its `README.md`; this skill keeps only the rules.

- **Compare, don't guess (principle 1, rules 1–4).** The user found Listary's folder list easier to read. A side-by-side screenshot with the same folders showed the causes: the app's rows carried full paths, had no icon column, and had uneven gaps. The fix was name-only rows, an icon column, a parent-name disambiguator and fixed row height.
- **"Like X" means X's interaction (principle 2, rule 8).** The first subfolder version opened subfolders inside the same card. The user had asked for Listary's behaviour, which is a separate cascading list. It was rebuilt as cascading submenus.
- **Rule 6.** The drop-down list touched the bar that opened it and read as one block. It became a card with its own surface, shadow and inset.
- **Rules 7 and 16.** Submenus flip left at the screen edge and move up above the taskbar. The flip and move-up cases were covered only by unit tests at first.
- **Rules 10–12.** The bars attach to file dialogs and to other apps' title bars. An always-on-top bar stayed above other apps' windows. A click inside the target raised it with no focus event.
- **Rule 13.** A loud badge next to another app's window was rejected in favour of the host's greys.
- **Rule 14.** The nsh popups are transparent, so the system shadow was turned off and the card draws its own.
- **Rule 15.** On 2026-11-29 two unguarded test clicks landed in the owner's windows.

The skill holds general rules only. The user's correction: some lessons fit only this app, or only one case in it, such as the file-dialog bar. Those stay in the app's docs.
