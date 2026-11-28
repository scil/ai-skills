---
name: facebook
description: Edit published Facebook posts and prepare Marketplace listings in the built-in browser pane, then confirm the live text matches the local copy. Use when changing a live Facebook post or its photos, or when drafting or posting a Marketplace listing.
---

# Facebook posts and Marketplace listings

Hand-offs: general rules of the built-in browser pane → the built-in-browser skill. The owner's voice and the project's post files → the project's own README. Origin: [`readme.md`](readme.md).

Change a live post or listing only after the owner approves the exact text. Keep a local copy of each post, one section per language, and prove every edit against it.

## Principles

1. Approval comes first. Show the owner the exact new text and the sentence it follows. A public edit waits for a clear yes in chat.
2. One edit, one save, one comparison. After each save, compare the live text with the local copy before the next change.
3. Keep the owner's own news apart from the rules for other people. The owner's location, items and prices go in one paragraph. Rules for readers go in another paragraph, after the line that invites them.
4. If a phrase decides who gets a price or a right, define it in the same post as an action that other people can see.
5. Text that must match a published post is data. The simple-english hook flags verbatim post text and Facebook field labels such as `Used - good`. Leave that text as it is.

## Paths

### Edit a live post

1. Open the post URL in a new pane tab with `preview_start`. Do not use the owner's own tab, because the owner can be in Messenger there. If you open a post from a tab that already shows Facebook, the post can open as a dialog whose menu does not open. Then open it in a new tab.
2. Open the editor and put the caret after an anchor sentence: [`references/facebook-editor.md`](references/facebook-editor.md) → "Open the editor" and "Place the caret".
3. To replace a phrase, select it with the `__sel` helper in the same reference. Type the new text with the `computer` tool. Enter twice starts a new paragraph. Enter once starts a new line in the same paragraph, for a numbered list. The editor does not turn "1." into a list. If the post uses curly quotes (’ “ ”), type curly quotes.
4. If you replace several lines with one line, the paragraph after them joins the new line. If the new line ends with a URL, link detection also takes the first word of that paragraph into the link. Fix: [`references/facebook-editor.md`](references/facebook-editor.md) → "Replace several lines".
5. Read the editor text around the anchor, and make sure that it is the approved text.
6. Save: [`references/facebook-editor.md`](references/facebook-editor.md) → "Save".
7. Done: the editor is closed, and the "Compare the live text" path passes.

### Create a new post

1. Write the post in a local file first, with the links filled in. Get the owner's yes on the exact text and the audience.
2. Open the profile in a new pane tab, and open the composer: [`references/facebook-editor.md`](references/facebook-editor.md) → "New post".
3. Set the audience before you type. Leave 设为默认分享对象 (set as default audience) unchecked, so that the owner's default does not change.
4. Type one paragraph at a time, as in "Edit a live post" step 3.
5. Hash the composer text and the local copy. They must match. A typed URL adds a link preview of the first link. Keep or remove it as the owner chose.
6. Post, then find the new post's URL from its timestamp link. Hash the live post, and write the URL and the hash in the local file.
7. Done: the post is live with the approved audience, and its text matches the local copy.

### Pin a post

1. Open the post menu and click 置顶帖子 (Pin post): [`references/facebook-editor.md`](references/facebook-editor.md) → "Pin".
2. A profile has one pinned post. Pinning a post unpins the one before it. Tell the owner which post lost the pin.
3. Done: the reloaded profile shows 置顶帖 (pinned post) above the post.

### Replace or remove a photo

1. Open the editor. To remove one photo, use the "Photos" steps in [`references/facebook-editor.md`](references/facebook-editor.md). Never click 移除帖子附件, because it removes every attachment.
2. To add an image that you made, use [`references/browser-pane.md`](references/browser-pane.md) → "Upload a generated image".
3. Save, then count the photos on the reloaded post.
4. Done: the post shows the expected photos, and the text still matches.

### Compare the live text

1. Reload the post. Click every 展开 (See more) button.
2. Run the snippet in [`references/facebook-editor.md`](references/facebook-editor.md) → "Hash the live text".
3. Hash each language section of the local copy with the snippet in "Hash the local copy".
4. If the lengths differ by about the number of line breaks, read [`references/browser-pane.md`](references/browser-pane.md) → "Hidden pane".
5. Done: the hash and the length match for each language. Write the result in the local file's notes.

### Draft a Marketplace listing

1. Read [`references/marketplace.md`](references/marketplace.md).
2. Give each listing a real price, or "Free" for a giveaway. A borrow offer goes in the description, next to a real price, never alone.
3. Write the item first, then the pickup place, then any program or campaign text.
4. Name a public place or a rough location, such as an intersection. Never a home address.
5. Done: each listing has a title, a price, a category, a condition, a description and a photo. The owner approved the text.

### Post or edit a Marketplace listing

1. Get the owner's yes on the exact listing text. Then fill in the form: [`references/marketplace-form.md`](references/marketplace-form.md).
2. Before you save, hash the form's description and the local copy. They must match.
3. For the photos, ask the owner to pick the files: [`references/browser-pane.md`](references/browser-pane.md) → "Files from disk".
4. The owner can publish or change the form while you work. If a ref goes stale, take a screenshot before the next action.
5. After you publish, close the boost offer. Never boost.
6. Write the listing URL and the hash of the live description in the local file.
7. Done: the live listing shows the approved title, price and photos, and its description matches the local copy.

## Not covered yet

These operations have no path, because no session did them yet:

- Unpin a post without pinning another.
- Change a listing's photos, price, category or condition.
- Mark a listing as sold or pending, renew it, or delete it.
- Make sure that a Marketplace search finds the listings.

If you do one of them, find the controls with `find` and screenshots, and get the owner's yes before each public change. After the task, add a path here and its selectors to a reference file. Then remove the operation from this list.
