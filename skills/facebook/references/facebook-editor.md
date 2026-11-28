# Facebook post editor (web)

Seen on 2026-11-27 in the Claude desktop built-in pane, signed in, with the Facebook interface in Simplified Chinese. The labels follow the interface language and change over time. If a selector finds nothing, find the control with the `find` tool and update this file.

`<Name>` is the account's display name as Facebook shows it.

## Open the editor

- Post menu button: `[role="button"][aria-label="可对<Name>的这篇帖子执行的操作"]`.
- Menu item: a `[role="menuitem"]` whose text has 编辑帖子 (Edit post).
- Editor: `[contenteditable="true"][aria-label="<Name>，分享你的新鲜事吧！"]`.
- On a post page, the first `contenteditable` in a dialog is the comment box (`写评论…`). It is not the editor.
- The menu needs about 2 seconds and the editor about 5. If the editor is missing, open the menu once more.

```js
const label = 'NAME'; // the display name
const open = async () => {
  document.querySelector(`[role="button"][aria-label="可对${label}的这篇帖子执行的操作"]`)?.click();
  await new Promise(r => setTimeout(r, 2000));
  [...document.querySelectorAll('[role="menuitem"]')].find(m => m.textContent.includes('编辑帖子'))?.click();
  await new Promise(r => setTimeout(r, 5000));
  return document.querySelector(`[contenteditable="true"][aria-label="${label}，分享你的新鲜事吧！"]`);
};
let ed = await open(); if (!ed) ed = await open();
```

## Place the caret

Put a collapsed DOM range right after an anchor sentence, then type with the `computer` tool. Keep the helper on `window` so that later calls in the same page can use it.

```js
window.__caret = (anchor) => {
  const ed = document.querySelector('[contenteditable="true"][aria-label$="分享你的新鲜事吧！"]');
  const w = document.createTreeWalker(ed, NodeFilter.SHOW_TEXT);
  let n, hit = null;
  while ((n = w.nextNode())) { const i = n.data.indexOf(anchor); if (i >= 0) { hit = [n, i + anchor.length]; break; } }
  if (!hit) return 'no text';
  ed.focus();
  hit[0].parentElement.scrollIntoView({ block: 'center' });
  const r = document.createRange(); r.setStart(hit[0], hit[1]); r.collapse(true);
  const s = getSelection(); s.removeAllRanges(); s.addRange(r);
  return 'caret: ' + hit[0].data.slice(-30);
};
```

To replace a phrase, select it, then type the new text. The typed text replaces the selection:

```js
window.__sel = (s) => {
  const ed = document.querySelector('[contenteditable="true"][aria-label$="分享你的新鲜事吧！"]');
  const w = document.createTreeWalker(ed, NodeFilter.SHOW_TEXT);
  let n;
  while ((n = w.nextNode())) {
    const i = n.data.indexOf(s);
    if (i < 0) continue;
    ed.focus();
    n.parentElement.scrollIntoView({ block: 'center' });
    const r = document.createRange(); r.setStart(n, i); r.setEnd(n, i + s.length);
    const g = getSelection(); g.removeAllRanges(); g.addRange(r);
    return 'selected: ' + g.toString();
  }
  return 'no text';
};
```

The phrase must be inside one text node. Use a phrase from one line.

To read the result before you save, take `ed.textContent` around the anchor. `textContent` joins paragraphs with no line break.

## Save

- Save button: `[role="dialog"] [role="button"][aria-label="保存"]`.
- Scroll it into view, then read its center with `getBoundingClientRect`. Take a new screenshot, convert the center to the screenshot frame ([`browser-pane.md`](browser-pane.md) → "Click coordinates"), then `left_click` there.
- The position changes with the pane size. On the same day the center in CSS pixels was (378, 646), (307, 646), and (428, 646).
- Never click a ref that resolves to x = 0. One click at (0, 514) missed the Save button, and that edit lost a photo.
- If the save worked, the editor is gone about 6 seconds after the click.

## Photos

- To remove one photo: open 全部编辑 (Edit all), hover the photo, and click the X at its top right. Then click 完成 (Done).
- 移除帖子附件 (Remove post attachments) removes all attachments at once.
- The editor shows an "AI 标签" (AI label) setting. A drawn illustration does not need it.

## Hash the live text

Run this in the post page after you click every 展开 (See more). Set the first and the last words of the post.

```js
const first = 'FIRST WORDS', last = 'LAST WORDS';
const sha = async t => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)))]
  .map(x => x.toString(16).padStart(2, '0')).join('').slice(0, 16);
const norm = el => {
  const c = el.cloneNode(true);
  c.querySelectorAll('img').forEach(i => {
    const a = i.getAttribute('alt') || '';
    if (/\p{Extended_Pictographic}/u.test(a)) i.replaceWith(a); else i.remove();
  });
  return c.textContent.replace(/\s*\n\s*/g, '').trim();
};
const el = [...document.querySelectorAll('div')]
  .filter(d => { const t = d.textContent?.trim() || ''; return t.startsWith(first) && t.includes(last); })
  .sort((a, b) => a.textContent.length - b.textContent.length)[0];
const t = norm(el);
({ hash: await sha(t), len: t.length, photos: document.querySelectorAll('a[href*="/photo"] img').length });
```

Facebook shows emoji as `img` elements. The snippet puts each emoji back as its `alt` text and drops other images.

The hash removes all line breaks, so it cannot see a blank line that is extra or missing. To find one, take a screenshot of the editor or the post and look at the paragraph breaks.

## Hash the local copy

The local file has one section per language, for example `## English`, then `## 中文`, then `## Notes`.

```bash
node -e '
const fs=require("fs"),c=require("crypto");
const s=fs.readFileSync(process.argv[1],"utf8").replace(/\r/g,"");
const sec=(a,b)=>s.split("## "+a+"\n")[1].split("\n## "+b)[0].replace(/\s*\n\s*/g,"").trim();
for (const [a,b] of [["English","中文"],["中文","Notes"]]) { const t=sec(a,b); console.log(a, c.createHash("sha256").update(t).digest("hex").slice(0,16), t.length); }' <post-file>
```
