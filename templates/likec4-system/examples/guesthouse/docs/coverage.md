# Coverage map

This map links every item of the Logseq note `d/quality-dimensions`, and every theory it uses, to its place in the template core or in this example. Each counterpart is one of these: an element kind, an element, a relationship kind, a tag, a metadata key, or a view.

To trim the template for a project, find the item here and delete its counterparts. Then run `tools/check-model.mjs` (see the template README, "Trim for a project").

Notation: `kinds.c4` and `tags.c4` are the core files in the template's `spec/`; `topics.c4` is this example's `spec/topics.c4`. "README" is the template README. Model files are named by number, for example `30-application` is this example's `model/30-application.c4`. `docs/adr/` is this example's ADR folder; `docs/arc42.md` and `views/dimensions/` are in the template core. Views are named by id.

## 1. The note's 7 dimensions

### Core (核心: services)

| Note item | Counterpart |
|---|---|
| Which kinds of users | kinds `person`, `bot`, file `10-stakeholders`, view `context` |
| Outside systems (providers and callers, not users) | kind `external`, call edges, generated `supports` edges to use cases (UML supporting actors), views `context`, `svc*` |
| Which services | kinds `service`, `usecase`, file `20-offer`, view `services` |
| Outputs (产出) | key `output` on each service |
| Use cases | kind `usecase` (nested for steps), relationships `realizes`, `includes`, `extension`, views `svc*` |
| Concrete features (具体功能) | nested use cases, and the `featureComponent` parts that realize them, views `svc*` |
| Hardware stack | infrastructure nodes in `70-infrastructure`, keys `memory`, `storage`, `bandwidth` |
| Software stack | `technology` field on containers |
| Important decisions, reasons, rejected options, impact | kind `decision`, keys `reason`, `rejected`, `impact`, relationships `decides`, `serves`, views `why`, `decisions`, files `docs/adr/` |
| Verification: e2e tests and screenshots | element `delivery.e2e`, relationship `verifies`, key `verify` |

Core has no tag. It is the structure itself.

### Reach (对外接口)

| Note item | Counterpart |
|---|---|
| Which interfaces | kind `interface`, view `interfaces` |
| Languages | key `languages` on `guest` |
| Localization, different currencies | keys `currencies`, `localFormats` on `guest` |
| Accessibility | key `accessibility` on `guest`, tag `iso-interaction-capability` |
| Phones, screens, operating systems, browsers | keys `devices`, `screens`, `operatingSystems`, `browsers` on `guest` |
| Social media sharing | element `social`, interface `site.web.pages.htmlHead.previewTags`, use case `offer.discover.share` |
| Machine visitors: search crawlers | element `searchBot` (kind `bot`) |
| Machine visitors: AI crawlers | element `aiCrawler` |
| Machine visitors: AI calls through MCP and other protocols | element `aiAgent`, interface `site.api.mcp` |
| Machine visitors: other crawlers | element `otherBot` |
| Work: SEO | relationships from `searchBot` to interfaces `site.web.pages.htmlHead.searchTags`, `site.web.pages.htmlHead.structuredData`, `site.web.machineFiles`, use case `offer.machine.index` |
| Work: MCP | interface `site.api.mcp`, decision `why.decMcp` |
| Work: robots.txt | key `access` (allow, limit, block) on every bot, interface `site.web.machineFiles` |
| Important decisions | decision `why.decMcp` |
| Whole dimension | tag `q-reach`, view `qReach`, service `offer.machine`, view `sMachineVisit` |

### Speed ([[d/speed]])

| Note item | Counterpart |
|---|---|
| Caching: do not cache what must not be cached (no page cache after login at the CDN) | principle `why.cacheSafe`, decision `why.decEdgeCache`, key `rule` on `data.cachedPageRec`, tag `x-page-cache`, view `xPageCache` |
| d/speed laws: Amdahl, theory of constraints, Little, latency versus throughput, memory hierarchy | description of view `qSpeed` |
| d/speed diagnosis: USE, RED, four golden signals | key `signals` on `site.siteMonitor` |
| d/speed lab data and field data | key `fieldData` on `site.siteMonitor`, key `measure` on `why.goalFast` |
| d/speed 4S: Shrink, Skip, Scale, Shift (when, where, how) | key `speed` on `site.web`, `site.mainDb`, `site.pageCache`, `site.mailQueue`, `edge` |
| d/speed web frameworks: RAIL, critical rendering path, Core Web Vitals | description of view `qSpeed`, goal `why.goalFast` |
| Whole dimension | tag `q-speed`, view `qSpeed` |

### Reliability

| Note item | Counterpart |
|---|---|
| Set times, such as night | key `schedule` (cron) on `site.backupJob`, `site.cleanupJob`, `site.siteMonitor`, `delivery.iac`; key `maintenance` on node `vps`; the check fails if a run falls inside the window |
| Long runs | evidence, not a claim: `site.siteMonitor` signal "memory and disk growth per day" and its alerts (memory grows over 5% a day for 3 days, temp files over 1 GB); log rotation by `delivery.iac` |
| Maintenance | key `maintenance` (time slot) on node `vps`; the patch work is `delivery.iac` with its `schedule` inside the slot |
| Restart | automatic: key `restart` on node `vps`; by hand: edges `site.console -> site.web`, `site.console -> site.api` |
| Peak load (the most users it accepts) | key `capacity` on node `vps`, `site.api`, `site.api.aiChat`, each with `goal` and `verify`; element `delivery.load` (load tests) |
| When it fails: recovery tests | key `verify` on `site.backupJob`, view `oBackupRestore` |
| When it fails: release rollback | key `rollback` on `delivery.ci`, edge `site.console -> delivery.ci`, view `oDeployRollback` |
| Backup, offsite backup | element `site.backupJob` (kind `job`), element `offsite`, node `bucket` |
| Monitoring and alerts | element `site.siteMonitor` (kind `monitor`), element `pager`, key `alerts` |
| Key rule: idempotent | key `idempotent` on `site.api.pay`, decision `why.decChargeOnce`, view `pDoubleCharge` |
| Important decisions | decision `why.decChargeOnce`, risks `why.riskOneVps`, `why.riskProvider` |
| Whole dimension | tag `q-reliability`, view `qReliability` |

### Security and Safety ([[Ansible-for-Web]])

| Note item | Counterpart |
|---|---|
| Security | tag `q-security`, view `qSecurity`, components `site.api.auth`, `site.api.inputGuard` |
| Safety (folded into Security): children's photos, privacy | key `privacy` on `data.photoRec`, constraint `why.privacyLaw`, tag `iso-safety` |
| Privacy roles: subject, controller, processor | key `subject` on `#data-personal` entities, `#data-personal` edges to externals and key `dpa` on them, service `offer.myData` (see, export, delete my data) |
| Safety: AI gives no medical advice | key `refuses` on `site.api.aiChat`, decision `why.decAiHandoff` |
| Ansible-for-Web (hardening, audit, report, status) | element `delivery.iac`, keys `upgrade`, `audit` |
| Data classes | tags `data-personal`, `data-sensitive`, view `dataClasses` |

### Upkeep

| Note item | Counterpart |
|---|---|
| Single source of truth | principle `why.ssot`, element `delivery.repo`; one primary store per entity (tag `copy` on the others), one `owns` per entity, check warning on a write by a part that owns nothing in that store (tags `cache`, `read`) |
| Limits in code and git hooks, less manual work | principle `why.rulesInCode`, element `delivery.hooks` |
| Level of modularity | key `code` on each part, generated `model/generated/layers.json` (and `deptrac.yaml` through `stacks/php/`); check warnings: calls into another container land on an interface, no call cycles, fan-out at most 7; ISO `maintainability.modularity` |
| Upgrade and patch strategy | key `upgrade` on `delivery.iac` and on node `vps` |
| Deployment | element `delivery.ci`, key `deploy`, view `oDeployRollback` |
| Regular cleanup of old data | element `site.cleanupJob` (kind `job`), key `retention` on entities |
| Console | element `site.console` (an `interface`: the owner's entry point); each operation is a use case under `offer.run.operate` (`backUp`, `restore`, `clearCache`, `restart`, `rollBack`) and a console edge to the part that does it |
| Tests and docs | elements `delivery.e2e`, `delivery.docs` |
| Tests do not disturb normal running or statistics | key `rule` on `delivery.e2e` and on `data.visitStatsRec` |
| Whole dimension | tag `q-upkeep`, view `qUpkeep`, view `development` |

### Cost

| Note item | Counterpart |
|---|---|
| Money | key `cost` on externals and nodes, goal `why.goalCheap` |
| Hardware: memory, storage, bandwidth | keys `memory`, `storage`, `bandwidth` on node `vps` |
| Whole dimension | tag `q-cost`, view `qCost`, tag `cwe-400` |

### Multi-dimension topics (多维话题)

| Note item | Counterpart |
|---|---|
| Definition, relation to dimensions | comment in `tags.c4` and `topics.c4`, README rule 5 |
| Admission rule: 2 or more dimensions and its own decision or test | README rule 5 |
| Example: AI refusal and handoff (Security, Core, Cost) | tag `x-ai-handoff`, view `xAiHandoff`, view `sAiHandoff` |
| Example: page cache (Speed, Reliability, Core, Security) | tag `x-page-cache`, view `xPageCache` |

## 2. ISO/IEC 25010:2023 and related standards

| Item | Counterpart |
|---|---|
| 9 characteristics | tags `iso-*` in `tags.c4`, views `iso*` in `views/dimensions/iso25010.c4` |
| 40 sub-characteristics | key `iso`. `tools/check-model.mjs` proves each has evidence. |
| Mapping of the note's dimensions to ISO | comment above the `iso-` tags in `tags.c4` |
| 2011 to 2023 changes (Usability to Interaction capability, Portability to Flexibility, new Safety) | the tag names use the 2023 terms |
| ISO/IEC 25019:2023 quality in use | key `inUse` on services. The three top names in the note are unconfirmed. |
| ISO/IEC 25023 measures | key `measure` on goals |
| SEO is not in 25010 or 25019 | comment in `tags.c4`, view `qReach` description |

Sub-characteristic evidence in the example:

| Characteristic | Sub-characteristic: element |
|---|---|
| Functional suitability | completeness: `site.web.pages`, `offer.discover`. correctness: `site.api.booking`, `offer.book`. appropriateness: `offer.book` |
| Performance efficiency | `time-behaviour`: `site.web.pages`. `resource-utilization`: `site.web`. `capacity`: `site.api` |
| Compatibility | co-existence: `site.web` (plugins). interoperability: `site.web.machineFiles`, `site.web.pages.htmlHead.structuredData`, `searchBot` |
| Interaction capability | appropriateness-recognizability, self-descriptiveness: `site.web.pages`. learnability, operability, user-error-protection: `site.web.bookingForm`. user-engagement, inclusivity: `site.web`. user-assistance: `site.web.chatWidget`, `guest` |
| Reliability | faultlessness: `site.api.pay`. availability: `site.siteMonitor`. fault-tolerance: `edge`. recoverability: `site.mainDb`, `site.backupJob` |
| Security | confidentiality, authenticity, accountability: `site.api.auth`. integrity: `site.api.pay`, `site.api.inputGuard`. non-repudiation: `site.api.pay`. resistance: `site.api.inputGuard` |
| Maintainability | modularity, reusability: `site.api`. analysability: `site.siteMonitor`. modifiability: `delivery.hooks`. testability: `delivery.e2e` |
| Flexibility | adaptability: `guest`, `site.web`. scalability: `edge`. installability: `delivery.iac`. replaceability: `llm` |
| Safety | operational-constraint: `data.photoRec`. risk-identification, hazard-warning, fail-safe: `site.api.aiChat`. safe-integration: `llm` |

## 3. 4+1 view model (Kruchten 1995)

| 4+1 view | Counterpart |
|---|---|
| Scenarios (+1) | dynamic views `sBooking`, `sAiHandoff`, `sAnswer`, `sMachineVisit`, use cases in `20-offer`; the flows also drive the derived `supports` edges |
| Logical | views `containers`, `webParts`, `apiParts`, `dataStores`, `dataOwners` |
| Process | dynamic view `pDoubleCharge` |
| Development | element `delivery`, view `development`, dynamic view `oDeployRollback` |
| Physical, renamed operations | infrastructure views `oProduction`, `oStaging`, dynamic view `oBackupRestore`, operations parts (`job`, `monitor`, interface `site.console`) |

The note's code-plan-review gates, by view:

| Gate | Counterpart |
|---|---|
| S4 journeys | use cases, `s*` dynamic views |
| S7 reach (S7.1 machine visitors, S7.2 people) | `bot` elements, `guest` Reach keys, view `qReach` |
| L1 access | `site.api.auth`, tag `cwe-284` |
| L4 decision rules, L5 branches | `site.api.booking` (`cwe-691`, `cwe-697`), `site.web.bookingForm` |
| P1.2 idempotency, P5 multiple effects | key `idempotent`, view `pDoubleCharge` |
| P2 load, P4 latency | keys `capacity`, `speed`, view `qSpeed` |
| O1 deletion | `site.cleanupJob`, key `retention` |
| O2 batch | jobs `site.backupJob`, `site.cleanupJob`, `site.mailJob` |
| O3 owner steps (O3.3 console) | `site.console`, the five use cases under `offer.run.operate`, views `oBackupRestore`, `oClearCache`, `oRestart`, `oDeployRollback` |
| O4 outside content | `edge`, `site.api.inputGuard`, `llm` |
| D2 checks | `delivery.hooks` |
| D3 new mechanism | decisions |
| D4 copies (single source of truth) | principle `why.ssot` |
| D5 dependencies | `site.web` key `plugins`, risk `why.debtPlugins` |
| Cost has no view | tag `q-cost` only |

## 4. MITRE CWE-1000 pillars

| Pillar | Note dimension | Counterpart in the example |
|---|---|---|
| 682 incorrect calculation | Core | `site.api.booking` |
| 691 control flow | Core | `site.web.bookingForm` |
| 697 incorrect comparison | Core | `site.api.booking` |
| 435 interaction between entities | Reach, Upkeep | `site.web.machineFiles`, `site.api.mcp` |
| 664 resource lifetime | Speed, Reliability | `site.api.pay`, `why.decChargeOnce`, relationship to `payment` |
| 703 exceptional conditions | Reliability | `site.mailJob` |
| 284 access control | Security | `site.api.auth` |
| 693 protection mechanism failure | Security | `site.api.inputGuard`, `site.api.payHook`, `otherBot` |
| 707 neutralization (injection) | Security | `site.api.inputGuard` |
| 710 coding standards | Upkeep | `delivery.hooks` |
| 400 resource consumption (under 664) | Cost | `aiCrawler` |

All pillars are tags `cwe-*`, with views `cweSecurity`, `cweResources`, `cweLogic`, `cweInteraction`. The example "double click charges twice" (Reliability x process x CWE-664) is view `pDoubleCharge`.

## 5. C4 model

| C4 item | Counterpart |
|---|---|
| Level 1 System Context | view `context` |
| Level 2 Container | view `containers` |
| Level 3 Component | kinds `featureComponent` (delivers a use case) and `supportComponent` (serves other parts), views `webParts`, `apiParts` |
| Level 4 Code | key `code` (source globs). Code-Zoom draws this level. |
| `System landscape` diagram | view `index` |
| Dynamic diagram | `s*`, `p*`, `o*` dynamic views |
| Deployment diagram | infrastructure views `oProduction`, `oStaging` |

## 6. arc42

| Section | Counterpart |
|---|---|
| 1 Introduction and goals | views `services`, `why`, kind `goal`, `10-stakeholders` |
| 2 Constraints | kind `constraint`, view `why` |
| 3 Context and scope | views `context`, `interfaces` |
| 4 Solution strategy | decisions and principles, view `why` |
| 5 Building block view | views `containers`, `webParts`, `apiParts`, `operationsParts`, `dataStores`, `development` |
| 6 Runtime view | dynamic views |
| 7 Deployment view | infrastructure views `oProduction`, `oStaging` |
| 8 Cross-cutting concepts | `x-` tags and views (multi-dimension topics, one input), view `dataOwners`, view `dataClasses`, principles |
| 9 Architecture decisions | view `decisions`, `docs/adr/` |
| 10 Quality requirements | `q*` and `iso*` views, goals |
| 11 Risks and technical debt | kind `risk`, relationship `threatens`, view `risks`, `cwe*` views |
| 12 Glossary | `docs/arc42.md` section 12 |

## 7. ISO/IEC/IEEE 42010

| Slot | Counterpart |
|---|---|
| Stakeholders | `10-stakeholders` |
| Concerns | goals, constraints, `q-`, `iso-`, `cwe-` tags |
| Viewpoints | the view files, one per layer and dimension |
| Views | the views |
| Correspondences | relationships `realizes`, `stores`, `owns`, `decides`, `serves`, `threatens`, `verifies`, and `x-` views |
| Rationale | kind `decision`, `docs/adr/` |

## 8. ArchiMate layers

| Layer | Counterpart |
|---|---|
| Motivation | kinds `goal`, `constraint`, `principle`, `decision`, `risk` |
| Strategy | not modeled. Services in `20-offer` stand in for capabilities. |
| Business | kinds `person`, `service`, `usecase`, relationships `includes`, `extension` |
| Application | kinds `system` to `interface`, `job`, `monitor` |
| Data (passive structure) | kind `entity` |
| Technology, physical | infrastructure layer: node kinds `environment`, `zone`, `node` |
| Implementation and migration | tags `planned`, `deprecated` |

## 9. Q42 (arc42 quality model)

Q42 has 9 top dimensions (quality.arc42.org/dimensions, checked 2026-12-04). It has no tag set of its own here. It maps onto the `q-` and `iso-` tags.

| Q42 dimension | Counterpart |
|---|---|
| efficient | `q-speed`, `q-cost`, `iso-performance-efficiency` |
| flexible | `iso-flexibility` |
| maintainable | `q-upkeep`, `iso-maintainability` |
| operable | `q-upkeep` (console, monitor, jobs), `q-reliability` |
| reliable | `q-reliability`, `iso-reliability` |
| safe | `iso-safety` |
| secure | `q-security`, `iso-security` |
| suitable | the offer layer, `iso-functional-suitability` |
| usable | `q-reach`, `iso-interaction-capability` |

## 10. Methods from the note

| Method | Counterpart |
|---|---|
| A part for one dimension is a box, its dimension is a tag | README rules 2 and 3 |
| Put two systems side by side to see blind spots | this map, sections 2 to 9 |
| Facts live in dimensions, topics only link | README rule 5, `x-` views |
