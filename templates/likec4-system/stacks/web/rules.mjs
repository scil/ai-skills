// Web pack rules for tools/check-model.mjs. The check loads this file when a project
// includes this pack's spec/ folder.

// kinds that reach a service as users (the core has person)
export const userKinds = ["bot"];
// kinds that are containers: a call to one as a whole is a restart, not a call into its code
export const containerKinds = ["webapp"];

export function check({ elements, meta, fail }) {
  for (const e of elements) {
    if (e.kind === "bot" && !["allow", "limit", "block"].includes(meta(e).access)) fail(`bot ${e.id}: access must be allow, limit or block`);
  }
}
