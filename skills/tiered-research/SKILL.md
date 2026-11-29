---
name: tiered-research
disable-model-invocation: true
description: Research a question, verify a set of claims, absorb a field's published rules into a rule set, or build the source base for a report or a skill, with sources ranked by authority tier and every verdict naming the corpus it searched. Use when asked to check whether claims are true, to critically absorb an article or a chat transcript, to find "the latest" on a topic, to compare studies that disagree, to find and compare candidate tools or agent skills, to write a report that cites sources, or to give a skill a sources registry with dates and fingerprints. Owns the method of judging and registering sources; collecting coding resources for an implementation is gather-code-references, and turning references into project decisions is derive-project-plan.
---

# Tiered research

Research whose output is a set of verdicts and a source table, not an impression. Origin: [`readme.md`](readme.md).

## Principles

1. **Authority tiers decide what a source may do.** Tier 1, the owner's own documentation (a vendor for its product, a standard's own site), decides alone. Tier 2, empirical research, corroborates when two independent studies agree or one explains a tier-1 rule; a single study is "one study finds" and shapes no conclusion by itself. Tier 3, real exemplars, illustrate. Tier 4, blogs, posts and secondary coverage, point to a tier-1 or tier-2 source or are recorded as "reported". Table and scope fields: [`references/source-tiers.md`](references/source-tiers.md).
2. **Name the corpus before the verdict.** Before writing *not found* or *contradicted*, ask which corpus would contain the claim if it were true, and search that one. A verdict states where it looked. A vendor has several documentation sites; a claim about "OpenAI" may be about a blog post, not a repository.
3. **Verify the object, not the description of it.** An exemplar, a file, a number: fetch or list it directly (API call, tree listing, the paper's own page). Articles that describe a thing are tier 4 about that thing.
4. **State disagreements; do not resolve them by preference.** When tier-1 sources or studies conflict, record both with the scope that explains the difference (what was tested, on which task, what was measured). A clean conclusion the sources do not support is worse than a stated split.
5. **Splices are common.** A circulating sentence often joins a number from one study, a scope from another, and a rule of thumb from a guide. Pull the pieces apart and register each with its real source.
6. **Dates are two columns.** `source-date` is what the source states (published, revised, version); `checked` is when you looked. An undated living page is written as such, never given a guessed date.
7. **A table that stays in use carries its re-check date.** A source table that a living document keeps citing (a checklist's research appendix, a report that is updated) states `- Next re-check: <date>` in its header, and every row is checked again by then. A row reused before that date to back a new or changed claim is re-checked first when its `checked` is older than the registry's `gate-days`: 7 for fast-moving vendor facts (a tool's price, free tier, licence, maintenance, latest version), 30 for standards.
8. **A price is the list price.** Quote the normal price a new customer pays. A launch, first-purchase or limited-time price goes beside it, labelled `promo`, with its end date or `end date not stated`. An estimate built on a promo price is wrong once the promo ends: a cost per minute first quoted at ¥16 became ¥25–50 at list prices.

## Domain references

Each research type has its own reference with its corpora, scope fields and traps. Read the matching one before naming corpora; a question that spans two reads both. A new type gets its own file when its first incident teaches a corpus or trap the others lack.

- AI agents and LLMs (instruction files, prompting guidance, the skill format, agent behaviour, studies of agents): read [`references/ai-agents.md`](references/ai-agents.md).
- Agent skills (finding skills for a task, comparing them, checking facts about one): read [`references/skills.md`](references/skills.md).
- IT security (vulnerabilities, advisories, breaches, security tools, defence plans): read [`references/it-security.md`](references/it-security.md) before naming corpora.
- UI design (accessibility rules, design system scales, interaction guidance, how a product or game arranges its interface): read [`references/ui-design.md`](references/ui-design.md).

## Paths

### Verify claims

1. List every checkable claim from the input, one row each, quoting it.
2. For each, name the corpus that would hold it if true (owner's docs, the paper, the repository, the standard). Search there first; widen only after.
3. Record the verdict with the vocabulary in [`references/verdict-protocol.md`](references/verdict-protocol.md): CONFIRMED · PARTLY · NOT FOUND (in `<corpus>`) · CONTRADICTED (by `<source>`) · CONFLATED (pieces listed) · WRONG OBJECT (the claim is about X, checked against Y).
4. Done when every row has a verdict, a corpus, a source URL and a source date, and every CONFLATED row lists its pieces.

### Research a question

1. Write the question and the decision it serves. Search tier 1 first, dated and domain-restricted; then tier 2 on arXiv and publisher sites; tier 3 and 4 last.
2. For each study, record scope fields before findings (`source-tiers.md` §2). Look for the study that disagrees before writing what "the research says".
3. Report: what tier-1 sources say (and where they differ), what studies agree on, what they dispute and along which scope line, what is only reported. Numbers go in a table.
4. Done when every sentence of the conclusion can be traced to a row of the source table, and no conclusion rests on a single tier-2 or tier-4 row.

### Absorb a field into a rule set

For building or extending a skill's or a guide's rules from everything a field publishes, not checking given claims.

1. Write the scope (which kinds of app, platform or work) and the rules already held, so that the search skips them.
2. Search each kind of source separately, with a brief for each kind: the owners' guidelines (T1); peer-reviewed studies (T2); the docs of vendors whose products set the practice (T1 for each product, an example for anyone else); books (`source-tiers.md` §1); community articles and well-known blogs (T4).
3. Merge the findings into rules, one rule per behaviour. Each rule ends with its basis: its tiers and its source IDs. Where owners differ, the rule states how each one does it instead of picking one. A rule that rests on one vendor, a book or a blog only says so.
4. Leave out what nobody could find online, and list it under the gaps with the reason.
5. Done when every rule names its basis, every source ID it cites has a row in the record, every row is cited by a rule, and the gaps list what is missing, unchecked or left out.

### Survey candidates (find, then compare)

1. Write the need and the decision it serves. From the domain reference, list the discovery corpora that fit, with a query for each.
2. Search each corpus and keep every hit with the corpus that returned it. Merge duplicates and resolve each hit to its own object (the repository, the product page).
3. For each candidate, read the domain reference's facts from the object (tier 1). Record `source-date` and `checked`.
4. Compare in one table that carries `- Next re-check:`. A candidate known only from a tier-4 mention stays in the table as "reported, no source found".
5. If the domain reference names a catalog, search it first. At the end, register each new candidate in it. For skills, the catalog is skills-bank (`references/skills.md` §5).
6. Done when: the report names the corpora and queries. Each row has its tier-1 facts or a stated gap. The table has its re-check date. If the domain has a catalog, each new candidate is in it.

### Build a sources registry for a skill

1. Copy [`templates/sources.md`](templates/sources.md); one row per source with tier in `kind`, `purpose` saying what is taken *and what is not*, `source-date`, `-` fingerprint.
2. Set `last-refresh` and `gate-days` (7 for fast-moving vendor topics, 30 for standards).
3. Run the shared checker to fill fingerprints and GitHub commit dates: `project-docs/scripts/check-sources.ps1 -Path <registry> -Update`. Mark sites that answer 403/429 as `manual:<date>`.
4. Done when the checker reports no `-` fingerprints and every row has a `purpose` and a `source-date`.

