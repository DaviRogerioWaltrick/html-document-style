# Status report (weekly, monthly, QBR, board update)

- **Purpose**: show progress against a plan, surface risks and name the help needed.
- **Reader**: a sponsor, manager or board who reads it on a schedule and compares it with the last one.
- **Length**: 4 to 7 sections. Tabs when five or more.
- **Start from**: `template-exec-report.html` (drop the Outlook section for weekly reports).

## Sections, in order

1. **Summary**: overall status tag (On track, At risk, Off track) with one sentence of reason, KPI
   tiles with deltas against the last report, and the `.ask` box when help or a decision is needed.
2. **Progress against plan**: milestone table (milestone, due, forecast, status tag, note). A
   line or bar chart for the headline metric against plan.
3. **Results**: KPI table with actual, target, previous period, and variance with `.pos` and `.neg`.
4. **Risks and issues**: risk table with rating tag, exposure, owner, mitigation, date. Mark what
   is new since the last report.
5. **Decisions and asks**: table of what you need, from whom, by when.
6. **Next period**: top three priorities and the dates that matter.
7. **Appendix** (QBR): detail tables, Verified / Check lists, definitions.

## Rules

- Keep the section order stable between reports so a reader can compare.
- Example status definition: "At risk: a milestone will slip by more than one week unless action
  is taken."
- Report variance against the plan and against the last report.
- Say what changed since the last report in the lede.
- Do not mark a status green without a source. If unverified, mark it "Unverified" in a `t-warn` tag.
- Also apply the shared rules in content-rules.md §Avoid, all document types.
