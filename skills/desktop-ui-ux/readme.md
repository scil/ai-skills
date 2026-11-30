# desktop-ui-ux — where the rules came from

Created on 2026-11-29 from the Selection Bar work (`E:\GitHub\scil\selection-bar`, a Rust app on the nsh UI toolkit). That work added a folder bar under file dialogs, a list of folders, and a panel attached to other apps' title bars. The app's own values and workarounds are in its `README.md`; this skill keeps only the rules.

## The first rules, from one app

- **Compare, don't guess (principle 2; L1–L4).** The user found Listary's folder list easier to read. A side-by-side screenshot with the same folders showed the causes: the app's rows carried full paths, had no icon column, and had uneven gaps. The fix was name-only rows, an icon column, a parent-name disambiguator, and a fixed row height.
- **"Like X" means X's interaction (principle 3; M3).** The first subfolder version opened subfolders inside the same card. The user had asked for Listary's behaviour, which is a separate cascading list. It was rebuilt as cascading submenus.
- **M1.** The drop-down list touched the bar that opened it and read as one block. It became a card with its own surface, shadow and inset.
- **M2 and T2.** Submenus flip left at the screen edge and move up above the taskbar. The flip and move-up cases were covered only by unit tests at first.
- **W5–W7.** The bars attach to file dialogs and to other apps' title bars. An always-on-top bar stayed above other apps' windows. A click inside the target raised the target with no focus event.
- **V1.** A loud badge next to another app's window was rejected in favour of the host's greys.
- **V2.** The nsh popups are transparent, so the system shadow was turned off and the card draws its own.
- **T1.** On 2026-11-29 two unguarded test clicks landed in the owner's windows.
- **W13.** On 2026-11-30 the quick switch acted only on the first show of a file dialog. After a trip to Total Commander and back, the dialog stayed where it was (`crates/selbar-win/src/worker.rs`, `Dialogs::foreground`, `left_for_files`).

The skill holds general rules only. The user's correction: some lessons fit only this app, or only one case in it, such as the file-dialog bar. Those stay in the app's docs.

## The research, the same day

- **The check.** The user asked for the rules to be researched with `tiered-research`. The first 16 rules were checked against the platform guides: none was contradicted, and several were refined. The Win32 API reference added the most, on focus, ownership, shadows and work areas.
- **The wider sources.** The user then asked to also absorb the published rules, community practice, tutorials and books, not only to check the existing rules. Three research passes covered:
  - the platform guides: Microsoft, Apple, GNOME and KDE;
  - books and HCI studies;
  - launcher vendors' docs and well-known blogs.
- **The split into topic files.** That raised the count from 16 rules to about 70, so the rules moved into topic files with stable IDs, and each rule names its basis. Everything is recorded in `references/research.md`.
