# Postmortem and project review

- **Purpose**: record what happened, why, and what changes, without assigning blame.
- **Reader**: the team, the sponsor, and whoever meets the same situation later.
- **Length**: 6 to 8 sections. No tab bar under four sections.
- **Start from**: `template-analysis-page.html`.

## Sections, in order

1. **Summary**: what happened in two sentences, impact in numbers (duration, people or customers
   affected, cost), status tag (Resolved, Mitigated, Open), and the three actions that matter most.
2. **Impact**: who and what was affected, measured. Source of each number.
3. **Timeline**: table with timestamp, event, source. Use one time zone and say which. Mark
   detection, escalation, mitigation and resolution.
4. **Root cause and contributing factors**: the cause chain in a numbered list, from trigger to
   impact. Separate the root cause from factors that made it worse or slower to find.
5. **What went well and what did not**: two lists side by side (`.cols`).
6. **Actions**: table with action, owner, due date, status tag, and the failure it prevents. Mark
   each as prevent, detect or mitigate.
7. **Lessons**: three to five items, written so a reader outside the team can apply them.
8. **Verified / Check**: facts confirmed from logs or records, and claims not yet confirmed.

## Rules

- Describe systems, decisions and conditions. Do not name individuals as the cause.
- Every timeline entry has a source (log, message, record). Unsourced entries go in the Check list.
- Distinguish the proximate trigger from the root cause. Test the root cause by asking whether
  removing it would have prevented the impact.
- Close with how the team will know the actions worked (a measure and a review date).
- Also apply the shared rules in content-rules.md §Avoid, all document types.
