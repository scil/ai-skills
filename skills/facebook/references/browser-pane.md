# Built-in browser pane: facts for Facebook work

Seen on 2026-11-27 in the Claude desktop app (Code tab) on Windows 11.

## Hidden pane

- If the pane is hidden, `innerText` can come back with no line breaks, because the page has no layout.
- Example: a live post read 889 characters, and the local copy of the same text had 907. The 18 missing characters were line breaks.
- Rule: compare `textContent`, and remove the whitespace around line breaks on both sides (`replace(/\s*\n\s*/g, '')`).

## Stale coordinates

- After the page, the zoom or the pane size changes, `left_click` by coordinates fails with: `this tab's page, zoom or size has changed; take a new screenshot (computer{action:"screenshot"}) before using coordinate.`
- Rule: take a new screenshot, read the target's center again with `getBoundingClientRect`, then click.

## Upload a generated image

The pane cannot open a file picker for you. Put the file into the page's file input directly:

```js
const svg = `<svg ...>...</svg>`;            // or any image source
const img = new Image();
img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
await img.decode();
const canvas = Object.assign(document.createElement('canvas'), { width: 1080, height: 1080 });
canvas.getContext('2d').drawImage(img, 0, 0, 1080, 1080);
const blob = await new Promise(r => canvas.toBlob(r, 'image/png'));
const file = new File([blob], 'picture.png', { type: 'image/png' });
const dt = new DataTransfer(); dt.items.add(file);
const input = document.querySelector('[role="dialog"] input[type=file]');
input.files = dt.files;
input.dispatchEvent(new Event('change', { bubbles: true }));
```

A font that the page does not have falls back to a default font on the canvas. If the text style matters, render the image to PNG outside the browser first, and load the PNG as a data URL.

## Tabs

- `preview_start` with a `url` opens a new tab and leaves the owner's tabs alone.
- After the work, close your tab. Closing the last tab closes the pane.
