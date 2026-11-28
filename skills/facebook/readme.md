# facebook: where the rules came from

All rules come from one session on 2026-11-27. In that session, the owner renamed a project and edited two live story posts many times. The owner also replaced a photo with a drawn illustration and drafted seven Marketplace listings.

- **Approval first.** Every public edit waited for the owner's yes on the exact text. The owner changed the wording of almost every draft before it went live.
- **One edit, one save, one comparison.** A SHA-256 comparison after a save found a difference. The cause was missing line breaks in the read, not in the post. The fix is in `references/browser-pane.md`.
- **Own news apart from rules.** The owner's location and items were in the list of rules for readers. The owner asked to move that paragraph out of the list.
- **Define the phrase that decides a price.** "Open your porch" decided who got a lower price. It needed a definition that other people can see.
- **Never click a ref at x = 0.** A Save click by ref landed at (0, 514), and that edit lost a photo.
- **Never use 移除帖子附件 to drop one photo.** It removes every attachment.
- **Marketplace rules.** The owner first wanted borrow-only listings, then a coin donation line. The policy pages decided the shape in `references/marketplace.md`.
- **Convert click coordinates.** The viewport was 871 × 736 CSS pixels, and the screenshot frame was 800 × 676. A center from `getBoundingClientRect` needs scaling before a `left_click`.
- **The owner picks the photos.** Facebook's content security policy blocked every route for a file from disk. The owner's photo host sent no CORS headers. Base64 in a tool call was too large.
- **The owner can act in the same tab.** The agent was changing the first listing's title. Meanwhile, the owner added the photos and published it. The agent saw only a stale ref.
- **Close the boost offer.** After a publish, Facebook offered a paid boost in a dialog over the owner's listings.
- **The hash cannot see blank lines.** A live post had an extra blank line between two numbered rules. Only a screenshot of the editor showed it.
- **New post, pin and line replacement (2026-11-28).** The owner moved the rules out of two story posts into one new public, pinned post. The composer's audience was Friends by default. Replacing four rule lines with one link line joined the next paragraph to it twice, and the link took the next word. A post opened inside the same tab showed a menu that did not open.
- **The simple-english hook.** It flagged verbatim post text and Facebook field labels after every write. A change to that text breaks the match with the live post.
