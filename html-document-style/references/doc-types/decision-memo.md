# Decision memo (one-pager)

- **Purpose**: get one decision from one person or group, fast.
- **Reader**: one decision-maker or a small group who can decide from the first third of the page.
- **"One-pager"** requests map here only when a decision is requested. See Step 0 in `SKILL.md`.
- **Length**: one to two screens, one printed page. Three sections or fewer, so no tab bar.
- **Start from**: `template-analysis-page.html`. Keep the header, `.ask`, KPI tiles and one table. Delete the rest.

## Structure

1. **Header band**: title, "To / From / Date" in the purpose line, badges for status and decision date.
2. **Decision requested** (`.ask`): one sentence. What, by whom, by when.
3. **Recommendation and why**: three bullets, each with a number.
4. **Options considered**: table with option, cost, result, reason, and a `.hl` row for the
   recommendation. Name the option rejected and the reason.
5. **Risks and what would change the recommendation**: one callout, or a two-row table.
6. **Verified / Check**: two short lists. Skip only if every claim is sourced in the text.
7. **Next steps**: owner, action, date.

## Rules

- The reader can decide from the top third of the page.
- State the cost of waiting.
- Name the irreversible step, if there is one, in a `.note.warn`.
- No navigation, no controls, no charts unless one chart is the argument.
