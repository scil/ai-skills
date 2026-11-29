# UI design research

Read this file for a question or a claim about interface design: accessibility rules, the scales of a design system (color, radius, spacing, type, motion), interaction guidance, a desktop window's behaviour, an HCI principle, or how a shipped product or game arranges its interface. It adds corpora and traps to the general method. The tiers and the verdicts stay as in `source-tiers.md` and `verdict-protocol.md`. Origin: the Task City design language check of 2026-11-22 (`../readme.md`).

## 1. Corpus by claim type

| Claim is about | Search first (T1) | Then | Notes |
|---|---|---|---|
| An accessibility requirement (contrast, target size, focus, timing) | The WCAG Recommendation for the number, the level and the normative text: `w3.org/TR/WCAG22/` | The Understanding page of that criterion, for the conditions and the exceptions | Record the level (A, AA, AAA) with the criterion (§2.1, §2.2). |
| A value in a design system (a radius step, a duration, a type size) | The system's own guideline page | The system's published token files in its repository | A guideline site can be a script-rendered app (§2.3). |
| What a design system advises (how long a message stays, how many status signs) | The guideline page of that component or pattern | None | One page can give two numbers in two sections. Record both (§2.4). |
| A platform feature and its browser support | MDN and the specification | caniuse, for a sub-feature | Record the Baseline label and its date. |
| An HCI principle (pointing time, choice time, menu design, response-time limits) | None: it has no owner. The original peer-reviewed papers (T2) | Books and Nielsen Norman Group as pointers to the papers (T4 with weight) | A principle often circulates under the wrong origin: the 0.1/1/10 s limits are credited to a 1983 book, and they come from papers of 1968 and 1991. Register the paper the claim really rests on. |
| Interaction advice (undo, shortcuts, animation length) | None. This is advice with no owner | The article itself, read directly (T4) | Record it as advice. It supports a choice and decides no rule alone. |
| A desktop window's behaviour (menus, popups, focus, z-order, attached windows) | Microsoft Learn (the Win32 API reference and the Windows UX guide), the Apple HIG, the GNOME HIG | Menu studies (T2), for pointer behaviour | The API reference states many behaviours that the design guides skip. An earlier record: `desktop-ui-ux/references/research.md`. |
| How a game or a product arranges its interface | The maker's manual, official wiki or developer post | A community wiki (T4) | Many interface details have no owner page (§2.5). |

## 2. Traps and the rule for each

1. **The level is part of the claim.** A 2 px focus ring was credited to a level AA rule. The size comes from criterion 2.4.13, level AAA. Level AA (2.4.7) requires a visible focus and no size. Write the level beside each criterion.
2. **The condition lives in the Understanding page.** The Recommendation gives the number. The Understanding page gives the cases. If the edge is the only sign of a field, the edge needs 3 to 1. A 16 px target passes only with free space around it. If a timed message holds the only path to a function, it is a time limit. Read both pages before a verdict.
3. **A guideline site can return nothing to a text fetch.** `m3.material.io` is a script-rendered app. Read it in a browser, or read the token files in the system's repository (for Material: `material-components/material-web`, folder `tokens`). Register the token file with its commit date. Apple's Human Interface Guidelines pages are script-rendered too; their content comes from `developer.apple.com/tutorials/data/design/human-interface-guidelines/<page>.json`, and each page's latest change-log entry serves as its `source-date`.
4. **A system defines more steps than a project uses.** "Three shadow levels, from Material Design 3" was wrong, because Material Design 3 defines six. Write "a subset of N steps" and name the choice as the project's own.
5. **A game interface detail often has no owner page.** Four details were not on any maker page. Examples are an alert click that moves the camera, and the place of a toolbar. A community wiki is T4. The verdict is NOT FOUND with the corpus named, and the detail stays "reported". To establish it, look at the product itself.
6. **Your own doubt is a claim too.** The brief expected two claims to fail, and both were right in the owner's page. State a doubt in the brief as a doubt. If the source disagrees with the doubt, report the revision.

## 3. Registering the result

A design document that keeps citing its sources carries the table with `source-date`, the verdict and a re-check date. Standards use `gate-days` 30. A living guideline page is written as undated.
