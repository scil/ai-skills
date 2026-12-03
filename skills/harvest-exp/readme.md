# harvest-exp — where the rules came from

a finding is one kind of evidence, and the destination table decides where it goes.

- **Findings go to code-plan-review, not memory.** The user's global rule: lessons from incidents become questions or bindings there, never a new skill.
- **A high bar for a new plan-review question.** On 2026-12-03, a harvest followed a 3D task-app design. It proposed two new code-plan-review questions. One was a screen position that a sibling change moves. One was a category color that matches a state color. The user rejected every row. Many such lessons are not worth adding to code-plan-review. A question now needs a defect shape that recurs across projects and causes real harm.
- **No cross-project lesson in project memory.** Claude's memory loads per project directory; a general lesson stored there is never seen by another repository. The first version said memory "enters every session's context" — only the `MEMORY.md` index loads, and only in that project.
- **Procedures become skills.** project-docs's rule: a procedure is a skill, never a doc section.
- **Repository facts are placed by project-docs.** Its layers and ownership map choose the owner better than a hand-written "AGENTS.md / README / runbook" list, and the prompt stopped naming one project's section headings so it works in any repository.
- **The global instruction file is edited only by replacement.** It shares Codex's 32 KiB instruction budget, is capped at 4 KiB, and was about 3.9 KiB when this skill was written.
- **Evidence over recollection** was added because long sessions get compacted and lose verbatim error text.
- **An old lesson is a candidate, not a rule.** On 2026-11-24, an agent put lessons from a months-old development log into a workflow summary. The summary is in the user's Logseq graph. The first draft was a separate section named after the log. It copied the old practices as fixed steps. The user corrected it four times. The old practices were not fixed rules. Each one needed a decision (keep, replace or re-check) and a choice of paths. The rows also belonged in the sections that already owned them. The skill search went to the support layer. Page design and test layers went into the main stage table.
- **Only the candidate table is shown.** The original asked for a five-section retrospective in chat; the sections survive as the scan list in step 2.
- **Each candidate gets a picture.** On 2026-11-30, the user could not follow the context paragraphs of a candidate table (an order bug in a signal UI, a container file path). The same rows read clearly once each had a commented pseudocode block, so step 5 asks for one and step 6 keeps it where the destination allows.
