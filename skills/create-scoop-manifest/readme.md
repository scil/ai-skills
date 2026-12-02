# create-scoop-manifest

Maintainer notes. The agent reads `SKILL.md`.

## Origin

On 2026-12-02 this skill absorbed `scoop-manifest`, a project-local skill in the `scil/scoop-bucket` repository (`.claude/skills/scoop-manifest`). The two skills disagreed on NSIS setups, and a lesson had two possible homes. The bucket now links this skill through a directory junction and keeps its own conventions in its `AGENTS.md`.

| Old section in `scoop-manifest` | New home |
|---|---|
| Step 1, Probe, and `scripts/probe.ps1` | `SKILL.md` step 2, and `scripts/probe.ps1` |
| Step 2, the installer-type table | `references/manifest-patterns.md`, Package selection. The NSIS row changed (see below). |
| Inno Setup silent-install fallback | `references/manifest-patterns.md`, Inno Setup silent fallback |
| Step 3, `checkver`, `${version}`, `.sha256` hash, `arm64`, runtime notes | `references/manifest-patterns.md`, checkver and autoupdate, Hash handling, Persistence and install behavior |
| Step 3, key order and 4-space indent | the bucket's `AGENTS.md` |
| Step 3b, settings: persist or not, copy pattern | `references/settings-persistence.md` |
| Step 4, install and commit | `SKILL.md` step 5. The commit message formats moved to the bucket's `AGENTS.md`. |
| Gotchas | spread to the section that uses each one |

## The ElyOffice round trip (2026-12-02)

The old NSIS row said to unpack every NSIS setup with `#/dl.7z`. ElyOffice's setup installs eight sections into separate folders and links them with junctions, so 7-Zip produced one flattened folder with colliding paths. The manifest runs the setup silently instead (`scil/scoop-bucket`, `bucket/elyoffice.json`).

The validator passed that manifest, but a local round trip found three defects:

- `Start-Process -Wait` hung, because the setup leaves background engines running.
- The GUI shims printed nothing in an interactive terminal, so `bin` now points to batch wrappers.
- `scoop uninstall` refused while the engines ran. Scoop looks for running processes before any manifest script.

These became the Silent NSIS setup and GUI-with-command-line sections, and the round-trip offer in `SKILL.md` step 5.
