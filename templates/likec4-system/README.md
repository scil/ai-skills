# LikeC4 whole-system template

A LikeC4 model template for the whole structure of a system. The model describes the system layer by layer. The layers say who uses it, what it offers, and how it is built. They also say what data it keeps, how it is shipped, why it is like this, and where it runs. Quality is one dimension on top of that structure. Defects and multi-dimension topics are two more.

The template is a full set. It covers every item of the Logseq note `d/quality-dimensions` and every theory the note uses. `examples/guesthouse/docs/coverage.md` maps each item to its place in the files. A project copies the set and trims what it does not need (see "Trim for a project").

## Folder layout

The root holds the core: what every project uses, with no project names and no technology stack. Content for one stack or one project lives in its own folder.

| Folder | Holds | Rule for what goes in |
|---|---|---|
| `spec/`, `views/dimensions/`, `tools/`, `docs/arc42.md` | Core: element kinds, tags, the dimension views, the check script, the arc42 skeleton | General for any project and any stack |
| `stacks/<stack>/` | Packs and adapters for one platform, language or tool. `stacks/web/` adds the web element kinds (`bot`, `webapp`) and their check rules. `stacks/php/` turns the layer rules into a deptrac configuration. | Depends on one platform, language or tool |
| `examples/<project>/` | A whole project model. `examples/guesthouse/` is a small guesthouse site with booking and an AI chat (WordPress, PHP, MySQL). It gives every kind, tag and rule a working case. | Names one project's elements, technology or numbers |

An example folder has `likec4.config.json`, which pulls in the core through `include.paths`. LikeC4 and the check then load the core and the example as one model. A project's own topic tags (`x-`) live in its own `spec/` file, because each project has different topics.

## Layers and dimensions

The model has two parts.

The element tree holds the layers. Each layer is a set of element kinds. The layers follow ArchiMate (motivation, business, application, data, technology), with delivery added from the 4+1 development view. This template calls the technology layer infrastructure, so that it is not confused with delivery. Infrastructure is this template's name for what C4 and arc42 call the deployment view. Delivery is how code gets to production. Infrastructure is where it runs.

| Layer | Question | Element kinds | File |
|---|---|---|---|
| Stakeholders | Who uses it, what does it talk to? | `person`, `external` (`stacks/web` adds `bot`) | `model/10-stakeholders.c4` |
| Offer | What does it give to whom? | `service`, `usecase` | `model/20-offer.c4` |
| Application | What are its parts? | `system`, `container`, `store`, `queue` (`stacks/web` adds `webapp`), `featureComponent`, `supportComponent`, `interface`, `job`, `monitor` | `model/30-application.c4` |
| Data | What does it know? | `entity` | `model/40-data.c4` |
| Delivery | How is it built and shipped? | `devtool` | `model/50-delivery.c4` |
| Motivation | Why is it like this? | `goal`, `constraint`, `principle`, `decision`, `risk` | `model/60-motivation.c4` |
| Infrastructure | Where does it run? | `environment`, `zone`, `node` | `model/70-infrastructure.c4` |

Relationships connect the layers. A part `realizes` a use case. A use case `includes` a shared step, or adds optional behavior to a base use case with `extension`. A store `stores` an entity. One part `owns` each entity. A decision `decides` a part and `serves` a goal, a constraint or a principle. A risk `threatens` a part or a goal. A test `verifies` a use case. An outside system `supports` a use case. The check script generates these edges, so nobody writes them by hand.

The file names are the convention for a project folder; `examples/guesthouse/model/` follows it.

Tags hold the dimensions. A dimension cuts across all layers, so it is never a box.

| Dimension | Question | Tag prefix | Views |
|---|---|---|---|
| Quality, the note's terms | What does good mean? | `q-` | `views/dimensions/quality.c4` |
| Quality, ISO/IEC 25010:2023 terms | What does good mean? | `iso-` (sub-characteristics in metadata `iso`) | `views/dimensions/iso25010.c4` |
| Defects | How does it break? | `cwe-` (CWE-1000 pillars) | `views/dimensions/defects.c4` |
| Multi-dimension topics | Which topics touch 2 or more quality dimensions? | `x-`, declared by each project | the project's topic views (example: `examples/guesthouse/views/topics.c4`) |
| Data class | How careful must we be with this data? | `data-` | the project's data views (example: `dataClasses`) |

## Where the theories fit

The frame is ISO/IEC/IEEE 42010. Each other theory fills one slot. `examples/guesthouse/docs/coverage.md` has the full map for each theory: the note's dimensions, ISO/IEC 25010 and 25019, 4+1, CWE-1000, C4, arc42, 42010, ArchiMate and Q42.

| 42010 slot | Filled by |
|---|---|
| Stakeholders | stakeholders layer |
| Concerns | goals, constraints, principles, risks, and the quality and defect tags |
| Viewpoints | C4 levels 1 to 3 (application views), 4+1 views (runtime, delivery, infrastructure), offer and data views |
| Correspondences | `realizes`, `stores`, `owns`, `decides`, `serves`, `threatens`, `verifies`, and the `x-` topic views |
| Rationale | `decision` elements and ADR files |
| Document | arc42: each view title names its section (`docs/arc42.md`) |

C4 level 4 (code) is not modeled. Code-Zoom draws it from the code.

## Rules

1. The element tree holds structure only. Never nest elements under a dimension.
2. If a part runs or stores data, it is a box, even when it exists for one quality: a backup job, a console, a monitor. It also carries the quality tag.
3. If a quality is only a property of a part (for example modularity of the API), it is a tag on that part.
4. Tag every element and relationship that a dimension touches. A part often carries several tags. The backup job is `#q-reliability #q-upkeep`.
5. If a topic touches 2 or more quality dimensions and has its own decision or test, give it an `x-` tag. This template calls such a topic a multi-dimension topic (a name coined here). Its view indexes the facts. The facts stay on the elements. The test is the number of dimensions, not the number of parts. arc42 section 8 (cross-cutting concepts) is wider: it also holds rules that many parts share, such as logging or error handling. The `x-` topics are one input to that section.
6. Every service has a user: a `person`, or a user kind that a pack adds (`stacks/web` adds `bot`). An `external` is a partner system, never a user. Every leaf use case (a use case with no child use cases) has at least one `realizes` relationship. A parent use case is realized through its children.
7. Use cases nest like a tree: a service holds user goals, and a use case can hold its steps. If a step is shared across branches, use `includes`. If behavior is optional, use `extension`. LikeC4 rejects a relationship between a use case and its own child.
8. Every application part has a reason to exist, and its kind says which reason. A `featureComponent` realizes at least one use case. Some other part calls a `supportComponent` part. A `job` has a `schedule`, a caller, or a queue.
9. Every entity has one primary store and one owner. The primary store is the one `stores` edge that is not tagged `#copy`. A backup or a replica is a second `stores` edge with `#copy` on the edge or on its store. The owner is the one part with an `owns` edge: only it writes the entity. Another part that needs a change calls the owner. For example, the cleanup job calls `site.api.ops`, and that interface asks each owner to purge its own data. A store tagged `#cache` holds data that can be rebuilt, so any part may clear it. A call edge tagged `#read` only reads.
10. Every decision has `reason`, `rejected`, `impact` and `verify` metadata, at least one `decides` relationship, and one `serves` relationship.
11. Every risk has `mitigation` metadata and at least one `threatens` relationship.
12. Facts that a view cannot filter (cost, capacity, schedules, retention) go in metadata.
13. Never write a `supports` edge by hand. `node tools/check-model.mjs --write` derives them into `model/generated/supports.c4`. It starts at the parts that realize each leaf use case and follows the call edges. If the use case has a `flow` (its own, or a parent's), it keeps only the outside systems that also appear in the flow steps. If a part realizes several use cases, give each of those use cases a flow, or the result can be too wide. The parent still realizes its children's use cases: LikeC4 lifts each `realizes` edge to the parents. But when the script collects the outside systems for one use case, it skips the subtree of a child that realizes a different use case. For example, `pages` realizes `browse`, and its descendant `pages.htmlHead.previewTags` realizes `share`. The `social` edge on `previewTags` counts for `share`, not for `browse`. If a child also serves the parent's use case, add a second `realizes` edge from the child to that use case. The script then counts the child for both.
14. Every edge from a user (a `person`, or a pack's user kind) or an `external` into a system lands on an `interface`. An owner console is an interface too: it is the owner's entry point, like the screens and APIs other users reach. Calls from the system out to an external need no interface: the calling part is the contact point. Inside the system, a call into a part of another container also lands on an interface. For example, the console signs in through `site.api.signIn`, not straight into `site.api.auth`.
15. Personal data has three roles, kept apart. The subject is the person the data is about: `metadata { subject }` on each `#data-personal` entity. The controller, who decides why the data is kept, is usually the organization that runs the system. A processor is an external that receives personal data: tag that edge `#data-personal`, and give the external a `dpa` key (its data processing agreement). The subject's rights are use cases (in the example, `offer.myData`), not `owns` edges.
16. Each part with code has its own `code` globs. The globs of two parts overlap only if one part is inside the other. The check turns the globs and the call edges into stack-neutral layer rules, `model/generated/layers.json` (rule 13 runs the same way). A stack adapter in `stacks/` turns those rules into the configuration of that stack's dependency tool.
17. An id carries its kind where a plain noun could mean something in another layer. A `job` ends in `Job` (`backupJob`, next to the use case `backUp`), a `queue` in `Queue`, a `store` in `Store`, `Db` or `Cache`, a `monitor` in `Monitor`, and an `entity` in `Rec` (`bookingRec`, next to the component `booking`). Components, interfaces and delivery tools keep plain names: they are the usual nouns of their layer. If you change a kind, rename the id, and the check finds the ids you missed.
18. Every write entry point has `idempotent`. A write entry point is an `interface` or a `job` from which a chain of calls reaches a side effect: a write to a store, a message on a queue, or a call to an external. A retry, a double click or a redelivered message arrives there, so the protection sits there, not on the part that writes. Tag a read-only call edge `#read`, so the chain does not follow it.

Core from the quality-dimensions note is not a tag. It is the structure itself. Users are stakeholders. Services and use cases are the offer. Features are `featureComponent` parts. The stack is the `technology` field and the infrastructure nodes. Decisions are the motivation layer.

## Metadata keys

| Key | Where | Meaning |
|---|---|---|
| `code` | application parts | Source globs, comma-separated, relative to the repository root. Code-Zoom reads this key. The check generates `model/generated/layers.json` from it. |
| `fanOut` | parts | The number of call targets the part may have above the limit of 7, with the reason |
| `subject` | `#data-personal` entities | The id of the person the data is about (the data subject) |
| `dpa` | externals that receive personal data | The data processing agreement with that processor |
| `output` | services | What the stakeholder gets |
| `flow` | use cases | The dynamic views that show it |
| `verify` | use cases, parts, decisions | The test or check that proves it |
| `iso` | any element | ISO/IEC 25010:2023 sub-characteristics it is evidence for |
| `fields`, `privacy` | entities | Content and privacy rules |
| `retention` | entities | How long the data is kept. Every `#data-personal` entity needs one, and a `job` must reach the entity's owner through call edges, so that something purges it. |
| `rule` | any element | A constraint in plain text that the element keeps. Write each fact once: another element that follows it names the first one with `see`. |
| `see` | any element | Ids of the elements that hold a fact this one follows, comma-separated. The check fails on an id that does not exist. |
| `maintenance` | nodes | The time slot when the node may go down, as `Tue 03:00-04:00`. It is not a function: the tool that patches (`delivery.iac`) has a `schedule` inside it. |
| `restart` | nodes | What happens with no human (for example, systemd restarts a failed service). A restart by hand is an edge from the console. |
| `capacity`, `goal` | parts, nodes | The most load it accepts, and the id of the goal that needs that number (for example `why.goalFast`). The check requires `goal` and `verify` with every `capacity`. |
| `cost`, `memory`, `storage`, `bandwidth`, `upgrade` | externals, nodes | Infrastructure facts |
| `speed` | parts | The 4S technique it applies (Shrink, Skip, Scale, Shift) |
| `signals`, `fieldData`, `alerts` | monitor | What is measured and when it alerts |
| `inUse` | services | Quality in use (ISO/IEC 25019) |
| `plugins` | containers | Plugin limits. Module rules are not a key: the `code` globs and the call edges give the layer rules. |
| `deploy`, `audit`, `install` | delivery tools | Delivery facts |
| `owner`, `mitigation` | risks | Who watches it, what reduces it |
| `schedule` | every part that runs on a timer (jobs, the monitor, delivery tools) | A cron expression, for example `0 2 * * *`. The check rejects other text. |
| `rollback` | operations parts | Run facts |
| `idempotent` | write entry points, and parts that call outside (`pay`) | The key that makes a retry safe (an event id, a message id, an `Idempotency-Key` header), or `by nature:` and the reason |
| `status`, `reason`, `rejected`, `impact` | decisions | Rationale |
| `priority`, `measure` | goals | Order and how it is measured |
| `languages`, `currencies`, `localFormats`, `accessibility`, `devices`, `screens`, `operatingSystems` | people | Reach for people. Packs add keys (`stacks/web/README.md`). |

## Views

The core has the dimension views. They select by tag, so they work in any project:

| File | Views | arc42 section |
|---|---|---|
| `views/dimensions/quality.c4` | `qReach`, `qSpeed`, `qReliability`, `qSecurity`, `qUpkeep`, `qCost` | 10 |
| `views/dimensions/iso25010.c4` | one `iso*` view per characteristic | 10 |
| `views/dimensions/defects.c4` | `cwe*` | 11 |

Every other view names the project's own elements, so each project writes its own. The example's views show the set to aim for (files under `examples/guesthouse/views/`):

| File | Views | arc42 section |
|---|---|---|
| `10-overview.c4` | `index`, `context` | 3 |
| `20-offer.c4` | `services`, one `svc*` per service | 1.1, 3 |
| `30-application.c4` | `containers`, `webParts`, `apiParts`, `interfaces`, `operationsParts` | 3.2, 5 |
| `40-data.c4` | `dataStores`, `dataOwners`, `dataClasses` | 5, 8 |
| `50-runtime.c4` | `s*` use cases, `p*` process, `o*` operations | 6 |
| `60-infrastructure.c4` | `oProduction`, `oStaging` | 7 |
| `70-delivery.c4` | `development` | 5, 8 |
| `80-motivation.c4` | `why`, `decisions`, `risks` | 1.2, 2, 4, 9, 11 |
| `topics.c4` | `x*`, one per multi-dimension topic | 8 |

## Use it in a project

1. Copy the core to `architecture/` in the project: `spec/`, `views/dimensions/`, `tools/` and `docs/arc42.md`. Do not copy `examples/`. From `stacks/`, copy only the packs the project needs, to `architecture/stacks/<name>/`. A web system copies `stacks/web/`; the check then runs its rules as well.
2. Add the project's model in `architecture/model/` and its views in `architecture/views/`. You can copy the example's `model/` and `views/` as a start and replace its content, or write the files from scratch with the same names.
3. Put the project's `x-` tags in `architecture/spec/topics.c4`. Keep the other spec files as they are.
4. Fill the layers in order: stakeholders, offer, application, data, delivery, motivation, infrastructure. Tag the elements with their dimensions.
5. Run `node architecture/tools/check-model.mjs architecture --write` to generate the `supports` edges and the layer rules.
6. If `stacks/` has an adapter for the project's stack, copy it and run it. For PHP: copy `stacks/php/` to `architecture/stacks/php/`, run `node architecture/stacks/php/deptrac.mjs architecture --write`, copy `architecture/model/generated/deptrac.yaml` to the project root, and run deptrac there. For another stack, write an adapter that reads `model/generated/layers.json` (for example, one for dependency-cruiser), and add it to `stacks/`.
7. Run `npx likec4 start architecture` to see the views. This command downloads the `likec4` package from npm.
8. Run the check (see "Check").

## Trim for a project

The set is built to be cut down. Remove whole pieces, then let the check find the leftovers.

1. To drop a layer, delete its model file and its view file. For example, a project with no data model deletes `model/40-data.c4` and `views/40-data.c4`.
2. To drop a dimension, delete its tag block in `spec/tags.c4` and its view file. LikeC4 then reports every element that still uses one of those tags. Remove the tags there.
3. To pick one quality vocabulary, keep either the `q-` tags or the `iso-` tags. Delete the other block and its view file.
4. To drop an element kind, delete it in `spec/kinds.c4`. LikeC4 reports every element of that kind.
5. Run the check. It lists every kind, relationship kind and tag that nothing uses any more. Delete them, or keep them on purpose.
6. Use `examples/guesthouse/docs/coverage.md` to see what a deleted piece stood for. A project that keeps its own coverage map copies it and deletes the rows it dropped.

## Limits

- `metadata` cannot be filtered or summed in a view. The cost numbers are in each element's details. Infrastructure nodes do not appear in element views, so their cost shows only in the infrastructure views.
- LikeC4 does not check rules 6 to 11 and 14 to 18, and it cannot derive edges (rule 13). `tools/check-model.mjs` does both.
- The design warnings test the model, not the code. A stack's dependency tool (deptrac for PHP) tests the code against the model. The generated deptrac configuration was not run against real code, because the example has no code.
- The names of the three ISO/IEC 25019 characteristics in the note are unconfirmed. The free ISO page confirms only that there are three.
- In an unscoped view, `include * where tag is #x` also returns the top-level parent of each nested element (for example `site`).
- After an arrow, `where kind is` filters by relationship kind, not element kind.
- `view` is a keyword, so it cannot be a metadata key. The use case key is `flow`.
- In a dynamic view, a step does not need a model relationship. The check warns about each step that has none.

## Check

`tools/check-model.mjs` checks seven things:

1. The files load with no errors.
2. Every element kind, relationship kind and tag in `spec/` is used at least once.
3. All 40 ISO/IEC 25010 sub-characteristics have evidence, and every `iso` value is a real sub-characteristic.
4. Rules 6, 9, 10, 11, 17 and the inbound part of 14 hold, every id in a `see` key names an element, every `schedule` is a cron expression, every `capacity` has a `verify` and a real `goal`, no scheduled run of a deployed part falls inside a `maintenance` window of its node, every `featureComponent` realizes a use case, and the rules of each loaded pack hold (`stacks/web`: every bot has a valid `access` value). A pack is a folder with `spec/` and `rules.mjs`; the check runs the rules of each pack whose `spec/` it loads.
5. It warns about a `supportComponent` part that nothing calls and a `job` with no schedule, caller or queue. It also warns about design signals: a call into another container that is not an interface, a call cycle, a call that writes a store where the caller owns no entity, an owner with no call edge to its primary store, a part with more than 7 call targets, a `#data-personal` entity with no `subject` person, a processor with no `dpa`, a `#data-personal` entity with no `retention`, an entity with `retention` whose owner no `job` reaches (nothing purges it), and a write entry point with no `idempotent` (rule 18). A warning does not fail the check, because early designs often have such gaps.
6. `model/generated/supports.c4` equals the derived `supports` edges (rule 13), and every `flow` names a dynamic view. It warns about a flow step with no model relationship, and about a use case with no flow whose parts also realize other use cases.
7. No two `code` globs overlap, except a part and a part inside it, and `model/generated/layers.json` equals the layer rules derived from the globs and the call edges (rule 16). Each part with `code` is a layer. A layer may depend on the layers it calls inside the same container, and on the layers nested inside it. A call between containers goes over the network, so it allows no code dependency.

It needs `@likec4/language-services` (`npm i -D @likec4/language-services`). Give it the project folder. In the template, that is the example:

```
node tools/check-model.mjs examples/guesthouse
node stacks/php/deptrac.mjs examples/guesthouse
```

In a project, give it `architecture`. The second command checks that the deptrac file matches `layers.json`. If the package is installed somewhere else, set `LIKEC4_LS` to its folder. After you change a part, a call edge, a realization, a flow or a `code` glob, run both commands once with `--write`. A folder with no `model/` (the template root, for example) gets a message and exit code 1.

Last result for the example, on 2026-12-05, with `@likec4/language-services` 1.61.1: 23 files (5 of them from the core), 118 elements, 179 relationships (23 of them derived `supports`), 8 infrastructure nodes, 54 views, 24 layers, 40 of 40 ISO sub-characteristics, 0 problems, 1 warning (the planned use case `cancel` has no flow).
