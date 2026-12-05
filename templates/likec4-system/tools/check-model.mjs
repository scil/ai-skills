// Checks a LikeC4 model made from this template.
//
// Usage: node tools/check-model.mjs [project folder] [--write]
// The project folder holds model/ and views/. It is the parent of tools/ by default.
// If the folder has likec4.config.json, the check also loads its `include.paths` (for
// example ../../spec in examples/guesthouse), as LikeC4 does. A subfolder with its own
// likec4.config.json is another project, so the check skips it.
// Needs @likec4/language-services (npm i -D @likec4/language-services). If it is installed
// somewhere else, set LIKEC4_LS to that package folder.
// --write rewrites the generated files model/generated/supports.c4 (check 6) and
// model/generated/layers.json (check 7). A stack adapter (stacks/<stack>/) turns
// layers.json into the configuration of that stack's dependency tool.
//
// Checks:
//   1. the files load with no errors
//   2. every element kind, relationship kind and tag in spec/ is used at least once
//      (after you trim a project, a kind or tag that nothing uses is a leftover)
//   3. every ISO/IEC 25010:2023 sub-characteristic appears in some `metadata { iso }`,
//      and every `iso` value is a real sub-characteristic
//   4. model rules: the rules of each included pack (stacks/web: each bot has `access` allow,
//      limit or block); each service has a user (a person, or a user kind a pack adds);
//      each call or `operates` edge from a user or an external into a system lands on an
//      `interface` (outbound calls from the system need no interface);
//      each leaf use case is realized (a parent use
//      case is realized through its children); each `featureComponent` realizes a leaf use case;
//      each entity has one primary store (a `stores` edge that is not #copy) and one owner;
//      each decision has reason, rejected, impact,
//      verify, a `decides` and a `serves`; each risk has a mitigation and a `threatens`
//      every `schedule` is a cron expression; no scheduled run of a deployed part falls inside
//      the `maintenance` window (for example Tue 03:00-04:00) of a node it is deployed on; each element
//      or node with `capacity` has `verify` and a `goal` that names a goal element;
//      the id of a job, queue, store, monitor or entity ends in its kind suffix (SUFFIX below);
//      each id in a `see` key names an element;
//   5. warnings (reason to exist): a `supportComponent` part that nothing calls; a `job` with no
//      `schedule` and no caller or queue link. Early designs often have such gaps.
//      Warnings (design signals, a partial test of modularity and one source of truth):
//        a call from one container into a part of another container that is not an interface;
//        a call cycle; a call that writes a store where the caller owns no entity (unless the
//        edge is #read or the store is #cache); an owner with no call edge to its entity's
//        primary store; more than 7 call targets (a part may accept more with `fanOut`);
//        a #data-personal entity with no `subject` person; an external that receives a
//        #data-personal edge with no `dpa`; a #data-personal entity with no `retention`;
//        an entity with `retention` whose owner no job reaches through call edges (nothing
//        purges it); a write entry point with no `idempotent`.
//        A write entry point is an `interface` or a `job` from which a chain of calls reaches
//        a side effect: a write to a store (not #read, not #cache), a message put on a queue,
//        or a call to an external. The chain does not follow #read edges, and it stops at
//        another interface or job (that one is its own entry point), at a container called as
//        a whole (a restart, not a call into its code), and at delivery tools.
//   7. code: the `code` globs of two parts overlap only if one part is inside the other.
//      model/generated/layers.json must match the globs and the call edges; --write updates it.
//      Each part with `code` is a layer. A layer may depend on the layers it calls
//      inside the same container, and on the layers nested inside it. A call between
//      containers goes over the network, so it allows no code dependency.
//   6. derived supporting actors: for each leaf use case, the outside systems (`external`)
//      it depends on. Two sources, combined:
//        call graph  start at the parts that realize the use case, and their children. Skip the
//                    subtree of a child that realizes a different use case: its edges belong to
//                    that use case (in the example, the `social` edge on pages.htmlHead.previewTags
//                    counts for share, not for browse). A child with a `realizes` edge to this use case too is kept.
//                    Downstream: follow call edges through interfaces, support components,
//                    stores, queues and jobs (a queue also leads to the jobs that take from
//                    it); stop at another featureComponent, which belongs to its own use cases.
//                    Upstream: an external that calls a realizing part, or calls an interface
//                    that leads to one. This can include too much.
//        flows       the dynamic views named in `metadata { flow }` (the use case's own, or
//                    the nearest parent's). If there are flows, keep only the externals that
//                    also appear in their steps. This removes noise and edges of other use cases.
//      The result must equal model/generated/supports.c4; run with --write to update it.
//      Errors: a flow that is not a dynamic view; a stale generated file.
//      Warnings: a flow step with no model relationship behind it; a use case with no flow
//      whose parts also realize other use cases (the derived result may be too wide).
// Exit code 1 if any check in 1 to 4, 6 or 7 fails. Warnings do not fail the check.

import { readdirSync, readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const args = process.argv.slice(2);
const writeGenerated = args.includes("--write");
const root = path.resolve(args.find((a) => !a.startsWith("--")) ?? path.join(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1")), ".."));

async function loadLanguageServices() {
  if (process.env.LIKEC4_LS) {
    const dir = process.env.LIKEC4_LS;
    const pkg = JSON.parse(readFileSync(path.join(dir, "package.json"), "utf8"));
    return import(pathToFileURL(path.join(dir, pkg.exports["./node"].default.import)).href);
  }
  return import("@likec4/language-services/node");
}

const ISO = {
  "functional-suitability": ["completeness", "correctness", "appropriateness"],
  "performance-efficiency": ["time-behaviour", "resource-utilization", "capacity"],
  compatibility: ["co-existence", "interoperability"],
  "interaction-capability": [
    "appropriateness-recognizability", "learnability", "operability", "user-error-protection",
    "user-engagement", "inclusivity", "user-assistance", "self-descriptiveness",
  ],
  reliability: ["faultlessness", "availability", "fault-tolerance", "recoverability"],
  security: ["confidentiality", "integrity", "non-repudiation", "accountability", "authenticity", "resistance"],
  maintainability: ["modularity", "reusability", "analysability", "modifiability", "testability"],
  flexibility: ["adaptability", "scalability", "installability", "replaceability"],
  safety: ["operational-constraint", "risk-identification", "fail-safe", "hazard-warning", "safe-integration"],
};
const ISO_ALL = Object.entries(ISO).flatMap(([c, subs]) => subs.map((s) => `${c}.${s}`));

if (!existsSync(path.join(root, "model"))) {
  console.log(`${root} has no model/ folder. Give a project folder, for example: node tools/check-model.mjs examples/guesthouse`);
  process.exit(1);
}
const files = {};
const loadedDirs = new Set(); // folders that gave .c4 files, to find packs
const walk = (d, base, prefix) => {
  for (const e of readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) {
      if (e.name === "node_modules" || e.name.startsWith(".") || existsSync(path.join(p, "likec4.config.json"))) continue;
      walk(p, base, prefix);
    } else if (/\.(c4|likec4)$/.test(e.name)) {
      files[prefix + path.relative(base, p).split(path.sep).join("/")] = readFileSync(p, "utf8");
      loadedDirs.add(d);
    }
  }
};
walk(root, root, "");
const configPath = path.join(root, "likec4.config.json");
const includePaths = existsSync(configPath) ? JSON.parse(readFileSync(configPath, "utf8")).include?.paths ?? [] : [];
includePaths.forEach((rel, i) => {
  const dir = path.resolve(root, rel);
  if (!existsSync(dir)) { console.log(`include path not found: ${rel}`); process.exit(1); }
  walk(dir, dir, `_include${i}/${path.basename(dir)}/`);
});

const problems = [];
const fail = (msg) => { if (!problems.includes(msg)) problems.push(msg); };
const warnings = [];
const warn = (msg) => warnings.push(msg);

// A pack (for example stacks/web) is a folder with spec/ and an optional rules.mjs. When the
// check loads a pack's spec/ (from include.paths, or because the project copied the pack inside
// its own folder), it also runs the pack's rules.mjs: user kinds, container kinds, own checks.
const packs = [];
for (const dir of loadedDirs) {
  const rules = path.join(path.dirname(dir), "rules.mjs");
  if (path.basename(dir) === "spec" && existsSync(rules)) packs.push(await import(pathToFileURL(rules).href));
}

const { fromSources } = await loadLanguageServices();
const likec4 = await fromSources(files, { printErrors: false });
for (const e of likec4.getErrors()) fail(`load: ${String(e.sourceFsPath ?? "").replace(/.*workspace./, "")}:${(e.range?.start.line ?? 0) + 1} ${e.message}`);
let model;
try {
  model = await likec4.computedModel();
} catch (err) {
  // LikeC4 can fail to build a model that has load errors (for example an element of a kind
  // no spec declares, because a pack is missing from include.paths)
  console.log(`${problems.length + 1} problem(s):`);
  for (const p of problems) console.log(`  ${p}`);
  console.log(`  the model could not be built: ${err.message}`);
  process.exit(1);
}

const elements = [...model.elements()];
const relations = [...model.relationships()];
let deploymentNodes = [];
try { deploymentNodes = [...model.deployment.nodes()]; } catch { /* older API: skip */ }
const byId = new Map(elements.map((e) => [e.id, e]));
const kindOf = (id) => byId.get(id)?.kind;
const parentId = (id) => (id.includes(".") ? id.slice(0, id.lastIndexOf(".")) : "");
const within = (id, p) => id === p || id.startsWith(p + ".");
const tagged = (x, t) => [...(x?.tags ?? [])].includes(t);
const isPrimaryStore = (r) => !tagged(r, "copy") && !tagged(r.source, "copy");

// ---- 2. declared but unused ----
const spec = Object.entries(files).filter(([f]) => /(^|\/)spec\//.test(f)).map(([, s]) => s.replace(/\/\/.*$/gm, "")).join("\n");
const declared = (re) => [...spec.matchAll(re)].map((m) => m[1]);
const usedKinds = new Set(elements.map((e) => e.kind));
const usedRelKinds = new Set(relations.map((r) => r.kind).filter(Boolean));
const usedTags = new Set([...elements, ...relations, ...deploymentNodes].flatMap((x) => [...(x.tags ?? [])]));
for (const k of declared(/^\s*element\s+([\w-]+)/gm)) if (!usedKinds.has(k)) fail(`unused element kind: ${k}`);
for (const k of declared(/^\s*relationship\s+([\w-]+)/gm)) if (!usedRelKinds.has(k)) fail(`unused relationship kind: ${k}`);
for (const t of declared(/^\s*tag\s+([\w-]+)/gm)) if (!usedTags.has(t)) fail(`unused tag: #${t}`);

// ---- 3. ISO sub-characteristics ----
const meta = (x) => { try { return x.getMetadata() ?? {}; } catch { return {}; } };
const isoUsed = new Set();
for (const e of elements) {
  const v = meta(e).iso;
  for (const s of (Array.isArray(v) ? v : v ? [v] : []).flatMap((x) => String(x).split(/[\s,]+/)).filter(Boolean)) {
    if (!ISO_ALL.includes(s)) fail(`${e.id}: unknown iso value '${s}'`);
    isoUsed.add(s);
  }
}
const isoMissing = ISO_ALL.filter((s) => !isoUsed.has(s));
for (const s of isoMissing) fail(`ISO sub-characteristic with no evidence: ${s}`);

// ---- 4. model rules ----
const incoming = (id, kind) => relations.filter((r) => r.target.id === id && r.kind === kind);
const outgoing = (id, kind) => relations.filter((r) => r.source.id === id && r.kind === kind);
const hasChildOfKind = (id, kind) => elements.some((c) => c.kind === kind && c.id.startsWith(id + "."));
const isCall = (r) => !r.kind || r.kind === "async";
// an external is a partner system, never a user; a pack can add user kinds
const USERS = new Set(["person", ...packs.flatMap((p) => p.userKinds ?? [])]);
for (const p of packs) p.check?.({ elements, relations, meta, fail, warn });
for (const e of elements) {
  const m = meta(e);
  const leaf = !hasChildOfKind(e.id, "usecase");
  if (e.kind === "service" && !relations.some((r) => r.target.id === e.id && USERS.has(r.source.kind))) fail(`service with no user: ${e.id}`);
  if (e.kind === "usecase" && leaf && !incoming(e.id, "realizes").length) fail(`leaf use case not realized: ${e.id}`);
  if (e.kind === "featureComponent" && !outgoing(e.id, "realizes").length) fail(`featureComponent realizes no use case: ${e.id}`);
  if (e.kind === "supportComponent" && !relations.some((r) => r.target.id === e.id && isCall(r))) warn(`supportComponent that nothing calls: ${e.id}`);
  if (e.kind === "job" && !m.schedule && !relations.some((r) => isCall(r) && (r.target.id === e.id || (r.source.id === e.id && r.target.kind === "queue")))) {
    warn(`job with no schedule, caller or queue: ${e.id}`);
  }
  if (e.kind === "entity") {
    if (incoming(e.id, "stores").filter(isPrimaryStore).length !== 1) fail(`entity needs exactly one primary store (a stores edge that is not #copy): ${e.id}`);
    if (incoming(e.id, "owns").length !== 1) fail(`entity needs exactly one owner: ${e.id}`);
  }
  if (e.kind === "decision") {
    for (const k of ["reason", "rejected", "impact", "verify"]) if (!m[k]) fail(`decision ${e.id}: no ${k}`);
    if (!outgoing(e.id, "decides").length) fail(`decision ${e.id}: no decides`);
    if (!outgoing(e.id, "serves").length) fail(`decision ${e.id}: no serves`);
  }
  if (e.kind === "risk") {
    if (!m.mitigation) fail(`risk ${e.id}: no mitigation`);
    if (!outgoing(e.id, "threatens").length) fail(`risk ${e.id}: no threatens`);
  }
}

// `see` names elements that hold a fact this one follows; each id must exist
for (const x of [...elements, ...relations]) {
  const v = meta(x).see;
  if (v === undefined) continue;
  for (const id of String(v).split(/[\s,]+/).filter(Boolean)) if (!byId.has(id)) fail(`${x.id}: see '${id}' is not an element`);
}

// a kind suffix on ids whose plain noun could mean something in another layer
// (in the example: the job `backupJob`, not `backup`, next to the use case `backUp`)
const SUFFIX = { job: ["Job"], queue: ["Queue"], store: ["Store", "Db", "Cache"], monitor: ["Monitor"], entity: ["Rec"] };
for (const e of elements) {
  const ends = SUFFIX[e.kind];
  const name = e.id.split(".").pop();
  if (ends && !ends.some((s) => name.endsWith(s) && name.length > s.length)) fail(`${e.id}: a ${e.kind} id ends in ${ends.join(" or ")}`);
}

// schedules are cron expressions; no run falls inside a maintenance window
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const cronField = (text, min, max) => {
  const out = new Set();
  for (const part of text.split(",")) {
    const m = part.match(/^(\*|\d+(?:-\d+)?)(?:\/(\d+))?$/);
    if (!m) return null;
    const [a, b] = m[1].split("-").map(Number); // "5" or "1-5"
    const [lo, hi] = m[1] === "*" ? [min, max] : [a, b ?? a];
    const step = m[2] ? Number(m[2]) : 1;
    if (lo < min || hi > max || lo > hi || step < 1) return null;
    for (let v = lo; v <= hi; v += step) out.add(v === 7 && max === 7 ? 0 : v);
  }
  return out;
};
const parseCron = (text) => {
  const f = String(text).trim().split(/\s+/);
  if (f.length !== 5) return null;
  const [minute, hour, dom, month, dow] = [cronField(f[0], 0, 59), cronField(f[1], 0, 23), cronField(f[2], 1, 31), cronField(f[3], 1, 12), cronField(f[4], 0, 7)];
  return minute && hour && dom && month && dow ? { minute, hour, dow } : null;
};
const parseWindow = (text) => {
  const m = String(text).match(/^(Sun|Mon|Tue|Wed|Thu|Fri|Sat) (\d\d):(\d\d)-(\d\d):(\d\d)$/);
  return m ? { day: DAYS.indexOf(m[1]), from: Number(m[2]) * 60 + Number(m[3]), to: Number(m[4]) * 60 + Number(m[5]) } : null;
};
const cronOf = new Map();
for (const e of elements) {
  const v = meta(e).schedule;
  if (v === undefined) continue;
  const c = parseCron(v);
  if (c) cronOf.set(e.id, c);
  else fail(`${e.id}: schedule '${v}' is not a cron expression (minute hour day-of-month month day-of-week)`);
}
let deploymentAll = [];
try { deploymentAll = [...model.deployment.elements()]; } catch { /* older API: skip */ }
for (const inst of deploymentAll.filter((d) => d.isInstance?.())) {
  const c = cronOf.get(inst.element.id);
  if (!c) continue;
  for (let n = inst.parent; n; n = n.parent) {
    const raw = (n.getMetadata?.() ?? {}).maintenance;
    if (raw === undefined) continue;
    const w = parseWindow(raw);
    if (!w) { fail(`${n.id}: maintenance '${raw}' must look like 'Tue 03:00-04:00'`); continue; }
    const hit = c.dow.has(w.day) && [...c.hour].some((h) => [...c.minute].some((mm) => h * 60 + mm >= w.from && h * 60 + mm < w.to));
    if (hit) fail(`${inst.element.id} runs inside the maintenance window of ${n.id} (${raw})`);
  }
}

// each capacity number serves a goal and has a test that proves it
for (const x of [...elements, ...deploymentNodes]) {
  const m = meta(x);
  if (m.capacity === undefined) continue;
  if (!m.verify) fail(`${x.id}: capacity has no verify (the test that proves the number)`);
  if (!m.goal) fail(`${x.id}: capacity has no goal`);
  else if (elements.find((e) => e.id === String(m.goal))?.kind !== "goal") fail(`${x.id}: goal '${m.goal}' is not a goal element`);
}

// inbound edges land on an interface
const OUTSIDE = new Set([...USERS, "external"]);
const topSystem = (id) => { const root = id.split(".")[0]; return elements.find((e) => e.id === root)?.kind === "system"; };
for (const r of relations) {
  if (!OUTSIDE.has(r.source.kind) || !(isCall(r) || r.kind === "operates")) continue;
  if (topSystem(r.target.id) && r.target.kind !== "interface") fail(`inbound edge must land on an interface: ${r.source.id} -> ${r.target.id}`);
}

// ---- 5. design signals (warnings) ----
const calls = relations.filter(isCall);
// the direct child of a system that holds id (a container, store, job ...), or null
const containerOf = (id) => {
  const parts = id.split(".");
  return parts.length >= 2 && kindOf(parts[0]) === "system" ? parts.slice(0, 2).join(".") : null;
};
// a call into another container lands on an interface (or on the container itself)
for (const r of calls) {
  if (OUTSIDE.has(r.source.kind)) continue; // the inbound rule covers these
  const b = containerOf(r.target.id);
  if (!b || b === containerOf(r.source.id) || r.target.id === b) continue;
  if (r.target.kind !== "interface") warn(`call into another container must land on an interface: ${r.source.id} -> ${r.target.id}`);
}
// call cycles among the parts
const callTargets = new Map();
for (const r of calls) {
  if (!callTargets.has(r.source.id)) callTargets.set(r.source.id, new Set());
  callTargets.get(r.source.id).add(r.target.id);
}
{
  const state = new Map();
  const stack = [];
  const reported = new Set();
  const visit = (n) => {
    state.set(n, 1);
    stack.push(n);
    for (const m of callTargets.get(n) ?? []) {
      if (OUTSIDE.has(kindOf(m))) continue;
      if (state.get(m) === 1) {
        const cycle = stack.slice(stack.indexOf(m));
        const key = [...cycle].sort().join(" ");
        if (!reported.has(key)) { reported.add(key); warn(`call cycle: ${[...cycle, m].join(" -> ")}`); }
      } else if (!state.get(m)) visit(m);
    }
    stack.pop();
    state.set(n, 2);
  };
  for (const n of callTargets.keys()) if (!OUTSIDE.has(kindOf(n)) && !state.get(n)) visit(n);
}
// one writer per store: a part writes a store only where it owns an entity
const ownsIn = (part, storeId) => relations.some((o) => o.kind === "owns" && (within(part, o.source.id) || within(o.source.id, part))
  && incoming(o.target.id, "stores").some((s) => s.source.id === storeId));
for (const r of calls) {
  if (r.target.kind !== "store" || tagged(r, "read") || tagged(r.target, "cache")) continue;
  if (!ownsIn(r.source.id, r.target.id)) warn(`writes store ${r.target.id} but owns no entity kept there (tag the edge #read, or the store #cache): ${r.source.id}`);
}
for (const o of relations.filter((r) => r.kind === "owns")) {
  for (const s of incoming(o.target.id, "stores").filter(isPrimaryStore).map((r) => r.source.id)) {
    if (kindOf(s) === "store" && !calls.some((c) => c.target.id === s && within(c.source.id, o.source.id))) warn(`owner ${o.source.id} has no call edge to ${s}, the store of ${o.target.id}`);
  }
}
// fan-out
const FAN_OUT = 7;
for (const [id, targets] of callTargets) {
  const accepted = parseInt(meta(byId.get(id)).fanOut, 10);
  const limit = Number.isFinite(accepted) ? accepted : FAN_OUT;
  if (targets.size > limit) warn(`${id} calls ${targets.size} parts (limit ${limit}; accept more with metadata fanOut): ${[...targets].join(", ")}`);
}
// privacy roles: subject on personal entities, an agreement with each processor
for (const e of elements) {
  if (e.kind !== "entity" || !tagged(e, "data-personal")) continue;
  const s = meta(e).subject;
  if (!s) warn(`#data-personal entity has no subject (the person the data is about): ${e.id}`);
  else if (kindOf(String(s)) !== "person") warn(`${e.id}: subject '${s}' is not a person element`);
}
for (const r of relations) {
  if (tagged(r, "data-personal") && r.target.kind === "external" && !meta(r.target).dpa) warn(`processor with no dpa: ${r.target.id} receives personal data from ${r.source.id}`);
}

// retention: personal data has a time limit, and some job reaches the owner that purges it
const STOP_REACH = new Set(["external", ...OUTSIDE]);
const reachedFrom = (start) => {
  const seen = new Set([start]);
  const todo = [start];
  while (todo.length) {
    const id = todo.shift();
    for (const r of calls) if (r.source.id === id && !seen.has(r.target.id) && !STOP_REACH.has(r.target.kind)) { seen.add(r.target.id); todo.push(r.target.id); }
  }
  return seen;
};
const fromJobs = new Set(elements.filter((e) => e.kind === "job").flatMap((j) => [...reachedFrom(j.id)]));
for (const e of elements) {
  if (e.kind !== "entity") continue;
  const m = meta(e);
  if (tagged(e, "data-personal") && !m.retention) warn(`#data-personal entity has no retention (how long it is kept): ${e.id}`);
  if (!m.retention) continue;
  for (const o of incoming(e.id, "owns")) {
    if (![...fromJobs].some((id) => within(id, o.source.id))) warn(`${e.id} has a retention, but no job reaches its owner ${o.source.id} to purge it`);
  }
}

// idempotency at each write entry point: a retry, a double click or a redelivered message arrives there
const ENTRY_KINDS = new Set(["interface", "job"]);
const STOP_KINDS = new Set(["interface", "job", "system", "container", ...packs.flatMap((p) => p.containerKinds ?? []), "devtool", "external", ...OUTSIDE]);
const sideEffect = (r) => {
  const k = r.target.kind;
  if (k === "store") return !tagged(r.target, "cache");
  if (k === "queue") return r.source.kind !== "job"; // a job's edge to a queue takes from it
  return k === "external";
};
for (const e of elements) {
  if (!ENTRY_KINDS.has(e.kind) || meta(e).idempotent) continue;
  const seen = new Set([e.id]);
  const todo = [e.id];
  let effect = null;
  while (todo.length && !effect) {
    const id = todo.shift();
    for (const r of calls) {
      if (r.source.id !== id || tagged(r, "read")) continue;
      if (sideEffect(r)) { effect = r; break; }
      if (!seen.has(r.target.id) && !STOP_KINDS.has(r.target.kind)) { seen.add(r.target.id); todo.push(r.target.id); }
    }
  }
  if (effect) warn(`write entry point with no idempotent (the key that makes a retry safe, or 'by nature: ...'): ${e.id}, via ${effect.source.id} -> ${effect.target.id}`);
}

// ---- 6. derived supporting actors ----
const dynamicViews = new Map([...model.views()].filter((v) => v.isDynamicView?.()).map((v) => [v.id, v]));

for (const v of dynamicViews.values()) {
  for (const step of v.edges()) {
    if (![...(step.relationships?.() ?? [])].length) warn(`flow ${v.id}: step ${step.source.id} -> ${step.target.id} has no model relationship`);
  }
}

// the flow names of a use case: its own, or the nearest parent use case's
const flowsOf = (u) => {
  for (let id = u.id; id && kindOf(id) === "usecase"; id = parentId(id)) {
    const f = meta(byId.get(id)).flow;
    if (f) return String(f).split(/[\s,]+/).filter(Boolean);
  }
  return [];
};

const fromCallGraph = (inside) => {
  const found = new Set();
  const seen = new Set(inside);
  const queue = [...inside];
  while (queue.length) {
    const id = queue.shift();
    const next = calls.filter((r) => r.source.id === id).map((r) => r.target.id);
    if (kindOf(id) === "queue") {
      next.push(...calls.filter((r) => r.target.id === id && r.kind === "async" && kindOf(r.source.id) === "job").map((r) => r.source.id));
    }
    for (const n of next) {
      if (kindOf(n) === "external") found.add(n);
      else if (!seen.has(n) && kindOf(n) !== "featureComponent" && USERS.has(kindOf(n)) === false) {
        seen.add(n);
        queue.push(n);
      }
    }
  }
  for (const r of calls) {
    if (kindOf(r.source.id) !== "external") continue;
    const t = r.target.id;
    if (inside.has(t) || (kindOf(t) === "interface" && calls.some((c) => c.source.id === t && inside.has(c.target.id)))) found.add(r.source.id);
  }
  return found;
};

const supports = [];
for (const u of elements) {
  if (u.kind !== "usecase" || hasChildOfKind(u.id, "usecase")) continue;
  const realizers = incoming(u.id, "realizes").map((r) => r.source.id);
  // skip the subtree of a child that realizes a different use case, unless it also realizes this one
  const ownRealizer = (id) => outgoing(id, "realizes").length > 0;
  const belongs = (id, p) => {
    if (id === p) return true;
    if (!id.startsWith(p + ".")) return false;
    for (let a = id; a !== p; a = parentId(a)) if (ownRealizer(a) && !realizers.includes(a)) return false;
    return true;
  };
  const inside = new Set(elements.filter((e) => realizers.some((p) => belongs(e.id, p))).map((e) => e.id));
  let found = fromCallGraph(inside);
  const flows = flowsOf(u);
  if (flows.length) {
    const inFlows = new Set();
    for (const name of flows) {
      const v = dynamicViews.get(name);
      if (!v) { fail(`use case ${u.id}: flow '${name}' is not a dynamic view`); continue; }
      for (const step of v.edges()) for (const id of [step.source.id, step.target.id]) if (kindOf(id) === "external") inFlows.add(id);
    }
    found = new Set([...found].filter((x) => inFlows.has(x)));
  } else if (realizers.some((p) => outgoing(p, "realizes").some((r) => r.target.id !== u.id))) {
    warn(`use case ${u.id}: no flow, and its parts also realize other use cases; add a flow to make the derived supports exact`);
  }
  for (const x of found) supports.push(`  ${x} -[supports]-> ${u.id}`);
}
supports.sort();
// write a generated file with --write; otherwise fail if it is stale
const syncGenerated = (rel, content, note) => {
  const file = path.join(root, ...rel.split("/"));
  const current = existsSync(file) ? readFileSync(file, "utf8").replace(/\r\n/g, "\n") : null;
  if (writeGenerated && likec4.getErrors().length) fail("--write skipped: fix the load errors first");
  else if (writeGenerated) {
    if (current !== content) {
      mkdirSync(path.dirname(file), { recursive: true });
      writeFileSync(file, content);
      console.log(`wrote ${rel} (${note}); run the check again without --write`);
    }
  } else if (current !== content) fail(`${rel} is out of date: run node tools/check-model.mjs --write`);
};
const generated = [
  "// Generated by tools/check-model.mjs --write. Do not edit by hand.",
  "// The outside systems each leaf use case depends on (UML supporting actors), derived from",
  "// the parts that realize it, the call edges, and the use case flows.",
  "",
  "model {",
  ...supports,
  "}",
  "",
].join("\n");
syncGenerated("model/generated/supports.c4", generated, `${supports.length} edges`);
if (writeGenerated) {
  // the file did not exist when the model loaded, so its relationship kind looked unused
  for (let i = problems.length - 1; i >= 0; i--) if (problems[i] === "unused relationship kind: supports") problems.splice(i, 1);
}

// ---- 7. code globs and the layer rules ----
const codeOf = new Map();
for (const e of elements) {
  const c = meta(e).code;
  if (c) codeOf.set(e.id, String(c).split(/\s*,\s*/).filter(Boolean));
}
const codeIds = [...codeOf.keys()].sort();
const literalPrefix = (g) => g.split(/[*?[{]/)[0];
for (const a of codeIds) {
  for (const b of codeIds) {
    if (a >= b || within(a, b) || within(b, a)) continue;
    for (const g of codeOf.get(a)) for (const h of codeOf.get(b)) {
      const [x, y] = [literalPrefix(g), literalPrefix(h)];
      if (x.startsWith(y) || y.startsWith(x)) fail(`code globs overlap: ${a} '${g}' and ${b} '${h}'`);
    }
  }
}
const layerOf = (id) => { for (let a = id; a; a = parentId(a)) if (codeOf.has(a)) return a; return null; };
const allowed = new Map(codeIds.map((id) => [id, new Set()]));
for (const r of calls) {
  const [a, b] = [layerOf(r.source.id), layerOf(r.target.id)];
  if (a && b && a !== b && containerOf(r.source.id) === containerOf(r.target.id)) allowed.get(a).add(b);
}
for (const a of codeIds) for (const b of codeIds) if (a !== b && within(b, a)) allowed.get(a).add(b);
// stack-neutral layer rules; a stack adapter (stacks/<stack>/) turns them into its tool's configuration
const layerRules = {
  generatedBy: "tools/check-model.mjs --write; do not edit by hand",
  rule: "One layer per part with code globs. A layer may depend on the layers in allow: the layers it calls inside the same container, and the layers nested inside it. Calls between containers go over the network, so they allow no code dependency.",
  layers: codeIds.map((id) => ({
    name: id,
    globs: codeOf.get(id),
    exclude: codeIds.filter((c) => c !== id && within(c, id)).flatMap((c) => codeOf.get(c)),
    allow: [...allowed.get(id)].sort(),
  })),
};
if (codeIds.length) syncGenerated("model/generated/layers.json", JSON.stringify(layerRules, null, 2) + "\n", `${codeIds.length} layers`);

console.log(`files ${Object.keys(files).length}, elements ${elements.length}, relationships ${relations.length}, infrastructure nodes ${deploymentNodes.length}, views ${[...model.views()].length}`);
console.log(`ISO 25010 sub-characteristics with evidence: ${ISO_ALL.length - isoMissing.length} of ${ISO_ALL.length}`);
console.log(`derived supports edges: ${supports.length}`);
for (const w of warnings) console.log(`  warning: ${w}`);
if (problems.length) {
  console.log(`${problems.length} problem(s):`);
  for (const p of problems) console.log(`  ${p}`);
  process.exit(1);
}
console.log("OK");
