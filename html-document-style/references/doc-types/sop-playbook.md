# SOP and playbook

- **Purpose**: let a trained person run a recurring process or respond to a known situation the same way every time.
- **Reader**: the person doing the work, mid-task. Needs fast lookup.
- **Length**: as long as the process needs. Sticky tabs, one tab per phase.
- **Start from**: `template-analysis-page.html`. Replace the Position and Projection sections with the process sections.

## Sections, in order

1. **Overview**: purpose in one sentence, scope (when this applies and when it does not), owner,
   version, last reviewed date, who approves changes. KPI tiles for frequency, duration, and tools
   if useful.
2. **Roles (RACI)**: table with step or phase down the side, roles across, and R, A, C, I in the
   cells.
3. **Before you start**: prerequisites, access, inputs, in a checklist (`ul.clean`).
4. **Procedure**: numbered steps in `ol.clean` grouped by phase. Each step: verb first, one action,
   the tool or place, the expected result. Warnings go in `.note.warn` directly before the step they
   apply to.
5. **Decision points**: table with condition, action, escalation.
6. **Quality checks**: what "done" looks like, how to verify, common errors in a table (symptom,
   cause, fix).
7. **Escalation and contacts**: who, when, how. Use roles. Add names only when the user provides them.
8. **Templates and references**: links, file locations, related SOPs.
9. **Change log**: date, change, author.

## Rules

- One action per step. If a step contains "and", split it.
- Name the tool, the screen or the command. No "update the system".
- Put the irreversible or costly steps behind a warning callout and a confirmation check.
- Mark steps that Claude or a script can do versus steps that need a person.
- Version and review date in the header badges. An SOP without a review date is stale.
- Do not include credentials, tokens or `.env` contents. Name where they live.
