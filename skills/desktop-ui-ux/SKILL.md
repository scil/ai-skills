---
name: desktop-ui-ux
disable-model-invocation: true
description: Improve the UI and UX of a desktop app's own windows (toolbars, bars attached to other apps' windows, popups, lists, menus, side panels) by comparing them with a reference app and fixing readability, placement, layering and focus. Use when asked to make a desktop window easier to read or use, to copy another app's behaviour, or to record a desktop UI lesson.
---

# Desktop UI and UX

The rules in [`references/patterns.md`](references/patterns.md) hold for any desktop app. Where each rule came from: [`readme.md`](readme.md).

## Principles

1. **Compare, don't guess.** Ask "why is X easier to read?" only with both apps on screen, showing the same data.
2. **"Like X" means X's interaction.** When the user names a reference app, copy how it behaves, not only how it looks. Name each deviation and get a yes before you build it.
3. **General rules here, app details in the app.** Pixel values, one app's content, and workarounds for one UI toolkit stay in that project's docs. This skill gets only the rule.
4. **Verify in the real window.** A unit test covers placement math. Only a screenshot of the running app shows whether the window reads well.

## Path 1: improve a window against a reference

1. Capture the app's window and the reference's window, both showing the same data, at the same scale.
2. Compare them one dimension at a time: row content, row rhythm, icons, surface and depth, placement, hover and open behaviour, focus, and colour. Write one cause per dimension.
3. Rank the causes by how much each one hurts reading or use. Check the [patterns](references/patterns.md) for a rule that already covers each cause.
4. Plan the changes, with any deviation from the reference named (principle 2), and get the user's yes.
5. Build them. Run the app, then screenshot the result next to the reference. Drive the app with scripted input only under the rules in [Verification](references/patterns.md#verification).
6. Done when each ranked cause is fixed or skipped with a reason, and a screenshot of the running app shows it.

## Path 2: record a desktop UI lesson

1. Ask: would this rule hold in another desktop app? If yes, it goes to [`references/patterns.md`](references/patterns.md), stated with no app name and no pixel values. Add one line to [`readme.md`](readme.md) that links to the app instance.
2. If it holds only for one app, or one case in it, it goes to that project's own docs, via `project-docs`.
3. Update an existing rule before you add a new one.
4. Done when the rule sits in one place, and the app instance links to it instead of copying it.
