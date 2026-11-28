# facebook: where the rules came from

All rules come from one session on 2026-11-27. In that session, the owner renamed a project and edited two live story posts many times. The owner also replaced a photo with a drawn illustration and drafted seven Marketplace listings.

- **Approval first.** Every public edit waited for the owner's yes on the exact text. The owner changed the wording of almost every draft before it went live.
- **One edit, one save, one comparison.** A SHA-256 comparison after a save found a difference. The cause was missing line breaks in the read, not in the post. The fix is in `references/browser-pane.md`.
- **Own news apart from rules.** The owner's location and items were in the list of rules for readers. The owner asked to move that paragraph out of the list.
- **Define the phrase that decides a price.** "Open your porch" decided who got a lower price. It needed a definition that other people can see.
- **Never click a ref at x = 0.** A Save click by ref landed at (0, 514), and that edit lost a photo.
- **Never use 移除帖子附件 to drop one photo.** It removes every attachment.
- **Marketplace rules.** The owner first wanted borrow-only listings, then a coin donation line. The policy pages decided the shape in `references/marketplace.md`.
- **The simple-english hook.** It flagged verbatim post text and Facebook field labels after every write. A change to that text breaks the match with the live post.
