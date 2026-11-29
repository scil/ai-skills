---
name: desktop-ui-ux
disable-model-invocation: true
description: Design, review or improve the UI and UX of a desktop app's windows (launchers, toolbars, tray apps, popups, lists, menus, side panels, bars attached to other apps' windows) against platform guidelines, HCI research and a reference app, covering layout, keyboard, focus, placement, feedback, notifications and accessibility. Use when building or reviewing a desktop window, making one easier to read or use, copying another app's behaviour, or recording a desktop UI lesson.
---

# Desktop UI and UX

The rules sit in topic files listed in [`references/patterns.md`](references/patterns.md), each rule with a stable ID and its basis. Their sources, verdicts and gaps: [`references/research.md`](references/research.md), re-checked by its `Next re-check` date. Where the first rules came from: [`readme.md`](readme.md).

## Principles

1. **Follow the platform first.** A platform owner's rule (T1) decides unless the user asks otherwise. Where platforms differ, the rule says how; follow the platform the app runs on.
2. **Compare, don't guess.** Ask "why is X easier to read?" only with both apps on screen, showing the same data.
3. **"Like X" means X's interaction.** When the user names a reference app, copy how it behaves, not only how it looks. Name each deviation and get a yes before you build it.
4. **General rules here, app details in the app.** Pixel values, one app's content, and workarounds for one UI toolkit stay in that project's docs. This skill gets only the rule.
5. **Verify in the real window.** A unit test covers placement math. Only the running app shows whether the window reads well and works from the keyboard.

## Path 1: design or review a window

1. Name the window's posture (`windows.md` W1) and the platform it runs on.
2. Read the topic files that apply: always [`windows.md`](references/windows.md), [`input.md`](references/input.md) and [`look.md`](references/look.md); [`lists.md`](references/lists.md), [`menus.md`](references/menus.md) or [`feedback.md`](references/feedback.md) when the window has lists, popups, messages, notifications or a tray icon.
3. Check the design or the running window against each rule that applies. List each miss with its rule ID.
4. Fix or plan each miss, and test per [`verification.md`](references/verification.md).
5. Done when every applicable rule is met or skipped with a reason, the skips are named to the user, and the checks in `verification.md` that apply have run.

## Path 2: improve a window against a reference

1. Capture the app's window and the reference's window, both showing the same data, at the same scale.
2. Compare them one dimension at a time: row content, row rhythm, icons, surface and depth, placement, hover and open behaviour, keyboard, focus, and colour. Write one cause per dimension.
3. Rank the causes by how much each one hurts reading or use. Look up the rule that covers each cause.
4. Plan the changes, with any deviation from the reference named (principle 3), and get the user's yes.
5. Build them. Run the app, then screenshot the result next to the reference. Drive the app with scripted input only under `verification.md` T1.
6. Done when each ranked cause is fixed or skipped with a reason, and a screenshot of the running app shows it.

## Path 3: record a desktop UI lesson

1. Ask: would this rule hold in another desktop app? If yes, it goes to the topic file that owns it, stated with no app name and no pixel values, under the next free ID. Add one line to [`readme.md`](readme.md) that links to the app instance.
2. If it holds only for one app, or one case in it, it goes to that project's own docs, via `project-docs`.
3. Update an existing rule before you add a new one. Look for a source with `tiered-research` and add its row to [`references/research.md`](references/research.md); with none, tag the rule *observed*.
4. Done when the rule sits in one place with its basis, and the app instance links to it instead of copying it.
