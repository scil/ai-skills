# Refresh changelog

Newest first. Each entry is written by the Refresh path (`refresh.md` §4); proposals are applied only after the user accepts them.

## 2026-12-01, two findings taken from the docs-system refresh (not a refresh of this registry)

- Source: the docs-system refresh of the same day (`changelog-docs-system.md` has the full entry). This registry's fingerprints and `last-refresh` are unchanged. Its other sources were not read.
- `claude-code-best-practices` was rewritten in November 2026. The Include/Exclude table is gone, so "Detailed API documentation (link to docs instead)" and "File-by-file descriptions of the codebase" no longer have a source. The page now says "Keep CLAUDE.md short", and it lists "Describe your architecture and file layout" as old advice. Pending, for the next refresh of this registry: re-cite `instruction-file/harness/claude-code.md` (the Include/Exclude rows) and the "Where this comes from" paragraph in `instruction-file/rules.md`.
- `claude-code-memory-docs`: a `CLAUDE.local.md` stops the direct `AGENTS.md` read, and a Project instructions setting picks which files load. Applied (accepted by the user on 2026-12-01) to `loading/harness-loading.md`, Instruction file row. Pending, for the next refresh of this registry: decide whether `rules.md` or the `CLAUDE.md` bridge template needs a line on this trap.

## 2026-10-24 — one rule-shape bullet from a session (not a refresh)

- Source: a user session that compressed a nine-line reply-language rule into one line by naming the established terms (diglot weave; matrix language, from the Matrix Language Frame model) and keeping only the parameters they leave open. No source was read; fingerprints and `last-refresh` are unchanged.
- Applied (accepted by the user): `rules.md` §2, new bullet "Name the established term, then only what it leaves open".

## 2026-10-20 — one finding taken from the docs-maintainer refresh (not a full refresh)

- Source: `claude-code-memory-docs`, read during the docs-maintainer refresh of the same day (its changelog has the full entry). Fingerprints and `last-refresh` here are unchanged; this skill's own gate is still due and its other sources were not read.
- Finding: Claude Code ≥ v2.1.277 reads `AGENTS.md` directly when no `CLAUDE.md` or `CLAUDE.local.md` is at or above the working directory; any such file turns the direct read off, so a personal `CLAUDE.local.md` without a `CLAUDE.md` hides `AGENTS.md` from its owner.
- Applied (accepted by the user): `harness/claude-code.md` loading row; principle 2 and the Create and Update paths in `SKILL.md` (the bridge is needed only for Claude-only lines, a `CLAUDE.local.md`, or older versions); `review-checklist.md` item 3. `templates/CLAUDE.md` unchanged: it is still the bridge when one is needed.

## 2026-09-15 — baseline

- Sources: 20 registered, fingerprints computed for the first time; 0 changed by definition.
- Verified today: 13 Claude Code claims from the Claude conversation against `code.claude.com/docs/en/memory` — 12 confirmed, 1 not found ("avoid 'always double-check'" has no official source; kept as an observed note in `harness/claude-code.md`). Codex chain, override, fallback, 32 KiB and concatenation order confirmed against `learn.chatgpt.com`.
- Exemplar reality check: `anthropics/claude-code` has no root `CLAUDE.md` (the Claude conversation named it as canonical); `supabase/supabase` carries the bridge pattern live (11-byte `CLAUDE.md`); `vercel/next.js` is 30 KB, within 2 KB of the Codex cap.
- Research: the ETH paper's exact deltas recorded in `sources.md`; the "150 lines / 20–23%" figure circulating in blogs is the paper's cost number attached to a line count the paper does not give — recorded as reported, not used.
- Proposals: none (initial build).

### 2026-09-15, third pass (user: vendors first; one study is not enough)

- `sources.md` reorganized by authority tier (`T1-vendor` · `T2-research` · `T3-exemplar` · `T4-report`), tier table at the top, admission-by-tier rule in `refresh.md` §3 and `SKILL.md` Refresh path.
- Two vendor pages added and quoted: Anthropic Claude Code best practices (Include/Exclude table, "would removing this cause mistakes", one-line emphasis exception, hooks deterministic vs file advisory) and OpenAI Codex best practices (what a good AGENTS.md covers, "add rules only after repeated mistakes", split into referenced files). Their one divergence (repository map) recorded in `rules.md` §1 and both harness files.
- Five studies added: Shepard & Albrecht (probe-refined guidance, +7.5 pp via file localization), Arabat & Sayagh (MSR 2026, mixed merge-rate effect, improvers had longer files), Chatlatanagulchai et al. (2,303 files), Galster et al. (AIware 2026, 2,853 repos), Voria et al. (maintenance). Principle 1 in `SKILL.md` and `rules.md` §1 rewritten: vendors first, research as corroboration, disagreement stated.
- `rules.md` §2 emphasis rule relaxed to Anthropic's exception: one emphasized line, after the rule was skipped.

### 2026-09-15, second pass (user asked for more explanation and research on the six verdicts)

- Two of the six verdicts were revised against primary sources: "OpenAI ~100 lines" is true of the Harness-engineering repo (Lopopolo, 2026-02-11), not of `openai/codex`, so the claim stands; "avoid double-check" is official in the platform prompting docs for Opus 5 (over-verification, self-correction), Opus 4.5/4.6 (aggressive language) and Fable 5 (over-prescriptive older instructions), so the claim stands. Both first verdicts had searched the wrong corpus.
- A second study registered: Lulla et al. (arXiv 2601.20404), efficiency only, developer-written files, gpt-5.2-codex, −28.6% median runtime. Reconciled with Gloaguen et al. in `readme.md`; principle 1 in `rules.md` now carries both halves and the undocumented-repo qualification (+2.7% when repo docs are removed).
- `anthropics/claude-code` checked at tree level: 1,592 entries, no `CLAUDE.md`/`AGENTS.md` anywhere. The blog claim is invented, not merely stale.
- Six sources added (two papers/reports, three Anthropic prompting pages, one vendor guide). Fingerprints computed with `-Update`.
- Edits applied to `readme.md`, `rules.md` §1–2, `harness/claude-code.md`, `sources.md`.
