# Look: colour, depth, spacing, type and motion

Index and tags: [`patterns.md`](patterns.md).

- **V1. Quiet by default.**
  - Use the host's greys and flat buttons *(observed)*.
  - Use the system font, and follow the user's light or dark setting and accent colour.
  - Use the accent sparingly, for important elements and the state of controls. Never use colour alone to show a state.
  - A loud badge or a bright bar next to another app's window reads as an ad.
  - Basis: T1 (S20, S21, S22, S23), observed.
- **V2. A transparent popup draws its own shadow.** *(Windows)*
  - A window with per-pixel alpha gets no system rounded corners. Turn off the toolkit's frame shadow, and draw the card's shadow with padding inside the window.
  - Clicks pass through only fully transparent pixels: draw the outer shadow rim at alpha 0, or hit-test it as transparent.
  - Keep the window no bigger than the card and its shadow.
  - For an opaque short-lived window, the system drop shadow (`CS_DROPSHADOW`, which follows the user's setting) is simpler.
  - Basis: T1 (S24, S25, S26).
- **V3. Use the platform's spacing scale.**
  - Windows 7 guide, in pixels at 96 dpi: 11 for dialog margins, 7 between related controls, 11 between unrelated ones, 5 from a label to its control.
  - Fluent: a 4 px grid. 8 between buttons, 12 between a control and its label, 16 from a surface edge to text.
  - Basis: T1 (S37, S40); macOS figures not yet checked.
- **V4. Use the system UI font and honour the user's text size.** On Windows 11 that is Segoe UI Variable: body 14, caption 12, never smaller than 12. Use semibold, not bold, and never turn off text scaling. Test with a larger system font. Basis: T1 (S21, S43, S63).
- **V5. Give every meaningful or interactive element an accessible name, and meet the contrast minimums.**
  - Names:
    - An icon-only button needs a name.
    - Don't put the role in the name.
    - Put the distinctive part of the name first.
  - Contrast: text at least 4.5:1.
  - A custom-drawn window answers `WM_GETOBJECT` with a UI Automation provider, so screen readers see each row. *(Windows)*
  - Basis: T1 (S44, S43, S49, S63, S78).
- **V6. Support contrast themes.**
  - On Windows, use system colour pairs, never hard-coded colours. Re-read the high-contrast setting on a system colour change. Test all four built-in contrast themes.
  - On macOS, offer a stronger palette under Increase Contrast.
  - Basis: T1 (S42, S79, S49), T4 (C3).
- **V7. Keep motion short and purposeful, and never make people wait for it.**
  - Fluent: entrances of 167, 250 or 333 ms, exits of 167 ms, a plain fade of 83 ms.
  - Under Reduce Motion, replace moving transitions with fades. The app must still work with animations off.
  - Nothing blinks except the text cursor.
  - Basis: T1 (S41, S50, S63).
- **V8. Feel native.** Buttons and rows show the normal arrow pointer; the hand pointer is only for links. Interface text cannot be selected, unlike content. Basis: T4 (reported by several posts; see the research gaps).
