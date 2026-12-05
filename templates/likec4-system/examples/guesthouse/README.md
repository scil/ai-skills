# Example: guesthouse site

A small guesthouse site with booking and an AI chat. It uses every element kind, relationship kind, tag and rule of the template, so each one has a working case. A new project can copy `model/` and `views/` from here as a start.

Stack: WordPress and PHP 8.3 for the web front end and the API, MySQL, Cloudflare in front, Stripe for payment, an LLM API for the chat, Ansible for server setup, and k6 for load tests.

| Path | Holds |
|---|---|
| `likec4.config.json` | The LikeC4 project. `include.paths` pulls in the template core (`../../spec`, `../../views/dimensions`) and the web pack (`../../stacks/web/spec`). |
| `spec/topics.c4` | This project's multi-dimension topic tags: `x-page-cache`, `x-ai-handoff` |
| `model/` | The layers, one file each (see the template README, "Layers and dimensions") |
| `model/generated/` | `supports.c4` and `layers.json` from `tools/check-model.mjs --write`; `deptrac.yaml` from `stacks/php/deptrac.mjs --write` |
| `views/` | The project views, one file per layer, and `topics.c4` |
| `docs/adr/` | One file per architecture decision |
| `docs/coverage.md` | Where each item of the note `d/quality-dimensions` lives in the core and in this example |

Check it from the template root:

```
node tools/check-model.mjs examples/guesthouse
node stacks/php/deptrac.mjs examples/guesthouse
```

View it from the template root with `npx likec4 start examples/guesthouse`. This command downloads the `likec4` package from npm.
