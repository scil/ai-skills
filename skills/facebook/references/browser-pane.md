# Built-in browser pane: facts for Facebook work

Seen on 2026-11-27 in the Claude desktop app (Code tab) on Windows 11.

## Hidden pane

- If the pane is hidden, `innerText` can come back with no line breaks, because the page has no layout.
- Example: a live post read 889 characters, and the local copy of the same text had 907. The 18 missing characters were line breaks.
- Rule: compare `textContent`, and remove the whitespace around line breaks on both sides (`replace(/\s*\n\s*/g, '')`).

## Stale coordinates

- After the page, the zoom or the pane size changes, `left_click` by coordinates fails with: `this tab's page, zoom or size has changed; take a new screenshot (computer{action:"screenshot"}) before using coordinate.`
- Rule: take a new screenshot, read the target's center again, then click as in "Click coordinates".

## Click coordinates

- `getBoundingClientRect` gives CSS pixels of the page viewport (`innerWidth` × `innerHeight`). A `left_click` coordinate is in the frame of the last screenshot. The two sizes can differ.
- Example: the viewport was 871 × 736 and the screenshot frame was 800 × 676. A button at CSS (428, 700) was at (393, 643) in the frame.
- Rule: multiply x by `frame width / innerWidth` and y by `frame height / innerHeight`. The screenshot result states the frame size.
- A click by `ref` needs no conversion. But a page change makes a ref stale, and a ref can resolve to x = 0 (see `facebook-editor.md` → "Save").

## The owner can act in the same tab

- The owner sees the pane and can click in it while you work. On 2026-11-27, the owner published a listing in the tab while the agent was changing it.
- Signs: a ref fails with `ref is stale (element removed)`, or the tool result says that the user clicked or pressed keys in this page.
- Rule: stop, take a screenshot, and read the URL and the page state. Report what changed, then continue from the new state. Never type into a form that you did not read again.

## Files from disk

- A Facebook page cannot load a file from your disk. Its content security policy blocks requests to other hosts, including `localhost`.
- An image on another site also fails, unless that site sends CORS headers. Example: the item photos on the owner's own website sent none.
- Do not paste an image as base64 into a tool call. A 170 KB photo is about 230,000 characters of output.
- Rule: put the photos in one folder, in the order of display, as `.jpg` or `.png`. Then ask the owner to click 添加照片 (Add photos) and pick them. First make sure that the pane is visible (`tabs_context`). If it is hidden, ask the owner to press Ctrl+Shift+B.
- To convert a `.webp` photo: `ffmpeg -loglevel error -y -i photo.webp -q:v 3 photo.jpg`.

## Upload a generated image

An image that the page itself draws from a short text, such as an SVG, needs no file. Put it into the page's file input directly:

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
