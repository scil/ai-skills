# tiered-research — where this came from

A method skill for research whose output is verdicts and a source table. It was harvested on 2026-09-16 from a memory written the day before, at the user's request that the lesson live in a skill rather than in one agent's memory.
一个方法型 skill：产出是判断和来源表。2026-09-16 由前一天写的记忆迁入，用户要求经验放在 skill 而不是某个代理的记忆里。

## The incident (2026-09-15) / 事故

While building `ai-agents-md`, six critical verdicts were given on two chat transcripts about AGENTS.md / CLAUDE.md. A second, deeper pass at the user's request found two of the six wrong, both for the same reason: the wrong corpus.
建 `ai-agents-md` 时对两段对话下了六条批判性判断。用户要求深挖后发现两条错了，原因相同：查错了语料。

- "Avoid 'always double-check'" was called *not found* after searching the Claude Code documentation; it is stated in Anthropic's platform prompting docs for Opus 5 and Fable 5. / 查的是 Claude Code 文档，其实在平台 prompting 文档里。
- "OpenAI keeps AGENTS.md around 100 lines" was called *contradicted* by the ~550-line `openai/codex/AGENTS.md`; the claim came from OpenAI's Harness-engineering post about a different, internal repository. Both facts are true; the comparison object was wrong. / 拿 `openai/codex` 仓库去比，而原话说的是另一个内部仓库。

Two further findings shaped the method. The user said one ETH study was "not enough weight" and that the agent vendors' own documentation must be the first authority; when the sources were then tiered, the seven studies disagreed exactly along their scope lines and the two vendors agreed on everything but one item, so stating the disagreement was the honest result. And a "canonical" example file that several blogs recommended did not exist anywhere in the repository's 1,592-entry tree; one API call settled it.
另两点定型了方法：用户说单篇 ETH 研究分量不够、厂商官方文档必须是第一权威；分层之后，七篇研究恰在各自范围上分歧，两家厂商只有一处不同，陈述分歧才是诚实结果。多篇博客推荐的"典范"文件在仓库全树里根本不存在，一次 API 调用就查清。

## The rules each part became / 规则

1. Wrong corpus → *name the corpus before the verdict; widen only after it is exhausted.*
2. Wrong comparison object → *the verdict vocabulary has WRONG OBJECT and CONFLATED, not just "wrong".*
3. One study → *tiers: the owner's docs decide, research corroborates in pairs, exemplars illustrate, reports point.*
4. Studies "contradicting" → *record scope fields before findings; the scope difference is the finding.*
5. Blog-described exemplar → *verify the object directly.*
6. Circulating numbers → *pull splices apart; register each piece.*

## The IT-security harvest (2026-10-23) / IT 安全经验

A defence plan for a WordPress VPS was researched with this method by four parallel subagents. Its lessons went into `references/it-security.md`, at the user's request that they live in this skill as a separate, security-only file. The lessons were: severity differs between project, CNA and distro; a breach detail found only in the attacker's claims stayed "reported"; a "free" tool recommended from memory had ended its free licences 9 days earlier; `DISALLOW_FILE_MODS` silently disables auto-updates; Docker bypasses ufw; a security scanner was itself compromised; a practitioner's four principles had been used as the report's frame until the user asked for a recognised framework; and one subagent brief about offensive tools was stopped by a safety classifier, while a defender-only brief succeeded.
用本方法、四个并行子代理为一台 WordPress VPS 做了防御方案调研。按用户要求，经验单独放进 `references/it-security.md`，只管 IT 安全。经验包括：项目、CNA、发行版的严重性评级不同；只出现在攻击者说法里的入侵细节仍记为"报道"；凭记忆推荐的"免费"工具 9 天前已停发免费许可；`DISALLOW_FILE_MODS` 会悄悄关闭自动更新；Docker 会绕过 ufw；安全扫描器自身被投毒；报告一度以某位从业者的四条原则为框架，直到用户要求改用公认框架；一个询问攻击工具的子代理任务被安全分类器拦停，而只问防守信息的任务说明顺利完成。

The same day the report became a framework-based checklist, and `it-security.md` §3 records what that taught.
同一天，报告被做成基于框架的检查清单，`it-security.md` §3 记录了从中学到的经验。

- The CIS IG1 rows were first written from memory. They were reconciled with the CIS workbook once the user downloaded it, because the download needs a registration form. 4 of the 56 proposed CSF functions were wrong.
  CIS IG1 各行最初凭记忆写成。用户下载 CIS 工作簿后（下载需填写注册表）才逐行核对，56 个建议的 CSF 职能中有 4 个是错的。
- NIST's CSF 2.0 PDF would not render. The categories were verified from NIST's JSON export instead, which also contains withdrawn CSF 1.1 identifiers.
  NIST 的 CSF 2.0 PDF 无法渲染，改用 NIST 的 JSON 导出核实类别；该导出里还混有已废止的 CSF 1.1 标识符。
- Coverage at category level exposed five governance and communication gaps that function-level coverage had hidden.
  按类别统计覆盖后，暴露出五个按职能统计时被掩盖的治理与沟通缺口。
- The user read the letter prefixes A–D on source IDs as an unexplained classification scheme. They were renamed to topic names.
  用户把来源编号上的字母前缀 A–D 误读为一种没有解释的分类体系，于是改成了主题名。

On 2026-10-23 a review of this skill's fit moved the last two lessons, with the evidence column and the licensed-title rule, into the project's own `cs-checklist` skill: they are about building that checklist, not about judging sources. §3 now keeps only the verification of a framework's own content. The same review added principle 7, a re-check date for source tables that stay in use, because the appendices had no way to age out a "free and maintained" fact.
2026-10-23 评估本 skill 是否合适后，后两条经验连同证据列、许可标题规则移入该项目自己的 `cs-checklist` skill：它们讲的是怎么建那份清单，而不是怎么判断来源。§3 现在只保留核实框架原文。同一次评估加了第 7 条原则：仍在使用的来源表要有复查日期，因为附录原先没有办法让"免费且在维护"这类事实过期。

## The skills survey (2026-11-24) / skill 调研

The Code Image/Skills page in the user's Logseq graph compared about 33 image-making skills. The user then asked that this skill also cover searching for skills, because search is part of research. The survey's lessons went into `references/skills.md`, and a general "Survey candidates" path went into `SKILL.md`. The security review of the same skills is the Vet path of `ai-skill-audit`, not this skill. The lessons were these:

- In four repositories, the README licence claim disagreed with the `LICENSE` file or `package.json`.
- Two listed "skills" had no `SKILL.md`.
- One repository had a new name, and its old version stayed on a `legacy` branch.
- One repository was deprecated and pointed to a successor.
- One repository held two copies of its `SKILL.md`.
- A README gave 75 templates, and the tree held 81.
Logseq 图谱里的 Code Image/Skills 页面比较了约 33 个出图 skill。之后用户要求本 skill 也覆盖"搜索 skill"，因为搜索也是调研的一部分。经验写进 `references/skills.md`，并在 `SKILL.md` 加了通用的"调查候选"路径。经验包括：四个仓库的 README 许可证说法和 `LICENSE` 文件或 `package.json` 不一致；两个被列为 skill 的项目没有 `SKILL.md`；一个仓库改了名，旧版留在 `legacy` 分支；一个已停更并指向新仓库；一个仓库有两份 `SKILL.md`；README 说 75 个模板，目录树里有 81 个。同一批 skill 的安全检查属于 `ai-skill-audit` 的 Vet 路径，不在本 skill。

## The UI design check (2026-11-22) / UI 设计核实

A web app's design language file mapped each visual rule to a source, partly from memory. The "Verify claims" path checked 24 items on the owners' pages: 11 confirmed, 8 partly right, 1 contradicted, 4 not found. The lessons went into `references/ui-design.md`. A focus ring size was credited to level AA and belongs to level AAA. A time limit on an "Undo" message failed criterion 2.2.1, and the condition was in the Understanding page only. The Material Design 3 site returned nothing to a text fetch. Four game interface details had no owner page. Two doubts stated in the brief were wrong, and the report said so.
一个 web 应用的设计语言文件把每条视觉规则对应到来源，部分凭记忆写成。用 "Verify claims" 路径在所有者页面上核实了 24 项：11 项确认，8 项部分正确，1 项被反驳，4 项未找到。经验写进 `references/ui-design.md`。焦点环尺寸被归到 AA 级，其实属于 AAA 级。带“Undo”的提示限时违反 2.2.1，而条件只写在 Understanding 页面里。Material Design 3 站点用文本抓取拿不到内容。四个游戏界面细节没有所有者页面。任务说明里写的两个怀疑是错的，报告如实指出。

## The desktop UI research (2026-11-29)

The shared skill `desktop-ui-ux` was built from one app's work. Its 16 rules were first checked with "Verify claims". Then the user asked for more than a check: the skill should take in the field's published rules, community practice, tutorials and books. Three subagents covered the platform guides, the books and studies, and the vendors and blogs. The rules went from 16 to about 70, and the record is `desktop-ui-ux/references/research.md`.

What the method lacked, and where it went:

- **No path for taking in a whole field** → the "Absorb a field into a rule set" path in `SKILL.md`.
- **No tier for books.** One subagent used them as "T4 with weight", and none had been opened → `source-tiers.md`.
- **Vendor docs used as the practice for other products.** The PowerToys Command Palette, Raycast and Alfred docs are each T1 only for their own product → `source-tiers.md`.
- **A frozen owner guide.** The Windows 7 desktop UX guide is still the most detailed source, but it says it is no longer updated → `source-tiers.md`.
- **Subagent output needed checking.**
  - One subagent cited seven papers from memory that it could not find online.
  - Another labelled a Microsoft engineer's blog as T1.
  - Apple's numbers arrived through a model's summary.
  - → the merge rule in `SKILL.md`, the research record, step 4.
- **Apple's HIG pages are script-rendered**, and their JSON data works → `ui-design.md` §2.3.
- **A widely cited origin was wrong.** The 0.1/1/10 s response limits are credited to a 1983 book, and they come from papers of 1968 and 1991 → the HCI principle row in `ui-design.md`.

## Boundaries / 边界

`gather-code-references` collects third-party coding resources for an implementation; `derive-project-plan` turns references into project decisions; `project-docs` and `ai-skill-audit` carry sources registries built with this method and share the checker script. `ai-skill-audit` also vets a chosen skill before install. This skill owns the method of finding candidates, judging sources and registering them. The record of third-party skills is the catalog of the user's `skills-bank` project. On 2026-11-24 the user chose a one-way link. This skill and `ai-skill-audit` run the `bank` CLI (`find`, `add`, `verdict`). skills-bank never calls a skill. Before that, both sides did discovery, per-skill facts and search, and neither one named the other.
`gather-code-references` 为实现收集编码资源；`derive-project-plan` 把参考变成项目决策；`project-docs` 与 `ai-skill-audit` 的来源表用本方法建、共用检查脚本。`ai-skill-audit` 还负责安装前检查（Vet）选中的 skill。本 skill 管找候选、判断来源和登记来源的方法。第三方 skill 的记录在用户的 `skills-bank` 项目 catalog 里。2026-11-24 用户选定单向关系：本 skill 和 `ai-skill-audit` 调用 `bank` CLI（`find`、`add`、`verdict`），skills-bank 从不调用 skill。在此之前，双方都做发现、记录事实和搜索，却互不提及。

## How to maintain / 怎么维护

Research types each have a reference file: `references/ai-agents.md` (the 2026-09-15 incident, split out of the general files on 2026-10-23), `references/it-security.md`, `references/skills.md` (2026-11-24) and `references/ui-design.md` (2026-11-24). A new wrong-corpus incident or a scope field on which studies disagree goes into the matching type's file; only a rule true for every type goes into `source-tiers.md` or `verdict-protocol.md`. A new type gets its own file. Keep `SKILL.md` a router.
每种调研类型有自己的参考文件：`references/ai-agents.md`（2026-09-15 事故，2026-10-23 从通用文件中拆出）、`references/it-security.md` 和 `references/skills.md`（2026-11-24）。新的"查错语料"事故、研究之间新的分歧维度，写进对应类型的文件；只有对所有类型都成立的规则才写进 `source-tiers.md` 或 `verdict-protocol.md`。新类型新建文件。`SKILL.md` 只做路由。
