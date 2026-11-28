# Marketplace listing form (web)

Seen on 2026-11-27 in the Claude desktop built-in pane, with the Facebook interface in Simplified Chinese. The labels change over time. If a step finds nothing, take a screenshot and update this file.

## Pages

| Page | URL |
| --- | --- |
| New item listing | `https://www.facebook.com/marketplace/create/item` |
| The owner's listings | `https://www.facebook.com/marketplace/you/selling` |
| One listing | `https://www.facebook.com/marketplace/item/<id>/` |
| Edit one listing | `https://www.facebook.com/marketplace/edit/?listing_id=<id>` |

On the owner's listings page, each listing is a `div` with `role="button"`, not a link. Its `aria-label` starts with the title. To get the listing id, click that row, then read the `/marketplace/item/<id>/` links on the page.

## Fill in a new listing

1. Get the refs with `read_page` and `filter: "interactive"`. The first two text boxes are the title and the price. The two comboboxes below them are the category (类别) and the condition (商品状况).
2. Click the title box and type the title. Click the price box and type the number only.
3. Click the category combobox. The `find` tool does not find the list items, so take a screenshot and click the item by coordinates.
4. Click the condition combobox and pick one item the same way. The items are `全新` (New), `二手 - 几乎全新` (Used, like new), `二手 - 成色好` (Used, good), and `二手 - 成色尚可` (Used, fair).
5. The description is the only `textarea`. Use `find` with the query "textbox" to get its ref. Click it, then type the whole description in one `type` action. A "\n\n" in the text makes a blank line.
6. Read back the form: the title is in the first text `input`, and the description is `document.querySelector('textarea').value`. Hash the description and the local copy as in [`facebook-editor.md`](facebook-editor.md).
7. Photos: [`browser-pane.md`](browser-pane.md) → "Files from disk".
8. Then click 下一页 (Next) and 发布 (Publish).

## Edit a live listing

1. Open the edit URL. The form has the same fields as a new listing.
2. To change one phrase in the description, select it in the `textarea`, then type the new text:

```js
const ta = document.querySelector('textarea');
const old = 'OLD PHRASE';
const i = ta.value.indexOf(old);
if (i >= 0) { ta.focus(); ta.setSelectionRange(i, i + old.length); }
({ i, selected: ta.value.slice(ta.selectionStart, ta.selectionEnd) });
```

3. Hash the `textarea` value and the local copy. Save only after they match.
4. The save button is `[role="button"][aria-label="更新"]` (Update), at the bottom of a long form. Scroll it into view and click it as in [`browser-pane.md`](browser-pane.md) → "Click coordinates".
5. If the save worked, the page goes to the owner's listings page. Open the listing URL, click every 查看更多 (See more), and hash the live description.

## Links in a description

A URL in a listing description shows as plain text, not as a link (seen 2026-11-28). A buyer must copy it. Say the place too, for example "Details are on my profile".

To find the description on the live page for a hash, use its first words and its last characters. The listing page has no other copy of it.

## After you publish

- Facebook opens a 速推交易帖 (Boost listing) dialog. A boost is a paid ad. Close it with `[aria-label="关闭速推交易帖对话框"]`, and never boost without the owner's own request.
- Messenger chat windows open over Marketplace pages. They belong to the owner. Do not click or close them.
