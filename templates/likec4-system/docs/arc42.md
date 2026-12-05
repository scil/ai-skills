# Architecture of <project>

arc42 skeleton. Each section names the LikeC4 views that hold its diagrams. If a section does not apply, leave it short.

The view names are those of `examples/guesthouse`. A project uses its own names but keeps the prefixes: `svc` for a service, `s` for a scenario, `p` for a process, `o` for an operation, `x` for a multi-dimension topic, and `q`, `iso`, `cwe` for the dimension views.

## 1. Introduction and goals

### 1.1 Requirements overview

Which stakeholders get which services, and what each service gives them. Views: `services`, `svc*`.

### 1.2 Quality goals

The goals in `model/60-motivation.c4`, in priority order, each with its measure. View: `why`.

### 1.3 Stakeholders

People, machine visitors and outside systems from `model/10-stakeholders.c4`. View: `context`.

## 2. Constraints

The constraint elements. View: `why`.

## 3. Context and scope

### 3.1 Business context

View: `context`. One table row per partner: what goes in, what comes out.

### 3.2 Technical context

View: `interfaces`. Each entry point, its protocol, and who calls it.

## 4. Solution strategy

The principles, and the few big decisions with the goal, constraint or principle each one serves. View: `why`.

## 5. Building block view

- 5.1 Level 1, whitebox of the system: view `containers`.
- 5.2 Level 2, whitebox of each container: views `webParts`, `apiParts`.
- Operations parts: view `operationsParts`.
- Data: views `dataStores`, `dataOwners`.
- Delivery: view `development`.

## 6. Runtime view

One subsection per flow: the `s*` scenario, `p*` process and `o*` operations dynamic views (in the example: `sBooking`, `pDoubleCharge`, `oBackupRestore` and others).

## 7. Deployment view

Infrastructure is this template's name for what C4 and arc42 call the deployment view. Views `oProduction`, `oStaging`. Hardware, capacity, maintenance windows and cost per node.

## 8. Cross-cutting concepts

One subsection per `x-` tag (multi-dimension topic), with its `x*` view (in the example: `xPageCache`, `xAiHandoff`). Write the trade-off and link the decision and the test. Also data classes and retention: view `dataClasses`. Section 8 is wider than the `x-` tags: add the rules that many parts share, such as logging, error handling and input checks, even when they serve one dimension.

## 9. Architecture decisions

View: `decisions`. One ADR file per decision in `adr/`.

## 10. Quality requirements

One subsection per quality, with its view and scenarios: `qReach`, `qSpeed`, `qReliability`, `qSecurity`, `qUpkeep`, `qCost`. In ISO/IEC 25010 terms, use the `iso*` views instead.

## 11. Risks and technical debt

View: `risks`. Each risk has an owner and a mitigation. Review each defect view for new risks: `cweSecurity`, `cweResources`, `cweLogic`, `cweInteraction`.

## 12. Glossary

Domain words, one meaning each.
