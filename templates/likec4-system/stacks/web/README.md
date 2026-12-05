# Pack: web

For a system that people and machines reach over the web. The core has no web parts. This pack adds them.

| File | Adds |
|---|---|
| `spec/web.c4` | Element kind `bot` (a machine visitor, and a user kind like `person`) and `webapp` (a container: the user interface in a browser) |
| `rules.mjs` | For `tools/check-model.mjs`: `bot` is a user kind, `webapp` is a container kind, and each bot has `access` |

## Use it

- In a project folder: copy this folder to `architecture/stacks/web/`. LikeC4 and the check load every `.c4` file under `architecture/`, and the check runs `rules.mjs` because it sits next to the loaded `spec/` folder.
- In an example folder of the template: add `../../stacks/web/spec` to `include.paths` in its `likec4.config.json`, as `examples/guesthouse` does.

If a model uses `bot` or `webapp` without this pack, LikeC4 reports an unknown element kind. The check then stops and says that it cannot build the model.

## Metadata keys

| Key | Where | Meaning |
|---|---|---|
| `access` | bots | What robots.txt and the edge do with this visitor: `allow`, `limit` or `block`. The check requires one of the three. What the visitor reads is not a key: it is a relationship from the bot to each interface. |
| `browsers` | people | The browsers the site supports (with the core keys `devices`, `screens`, `operatingSystems`) |

## Web items of the quality dimensions

The core views describe each dimension in general terms. For a web system, also cover these:

- Reach, machines: search crawlers, AI crawlers, AI agents (for example through MCP), other bots. SEO, robots.txt, sitemap.xml, llms.txt, schema.org structured data, link previews for social networks. Give each kind of machine its own `bot` element.
- Reach, people: browsers, social sharing.
- Speed: RAIL, the critical rendering path, Core Web Vitals (LCP, INP, CLS) from field data. Never cache a page after login at the CDN.
- Defects: CWE-435 (two correct parts that fail together), for example a correct site and a correct crawler that read robots.txt differently.
