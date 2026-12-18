# Executive report (C-level)

- **Purpose**: give a CEO, board or investor group the result, the outlook and the decisions needed.
- **Reader**: senior, short on time, reads the first card and scans the rest. May print it.
- **Length**: 5 to 7 sections. Summary readable in under two minutes.
- **Start from**: `assets/template-exec-report.html`. **Navigation**: sticky tabs.
- Status: not yet used on a real report.

## Sections, in order

1. **Executive summary**: `.ask` box with the decision requested (if any), a two-sentence lede, four
   KPI tiles with deltas against plan and prior period, three numbered messages (bold lead with a
   number, then why it matters), and one "Main risk" callout with the exposure and the date.
2. **Performance**: actual against plan. A line chart for the headline measure, a stacked bar for
   mix, then a variance table (actual, plan, variance, %, driver). Chart titles state findings.
   Colour variances with `.pos` and `.neg` by favourable or unfavourable effect.
3. **Outlook**: a projection chart with a downside-to-upside band and a target line, an assumptions
   table (anchor or assumption), a sensitivity table, and the Method and limits note. See
   `charts.md`, "Projections and scenarios".
4. **Risks**: table ranked by exposure: risk, rating tag (High, Medium, Low), exposure in currency,
   owner, mitigation with date. Five to eight rows.
5. **Decisions requested**: table with decision, recommendation and rejected alternative, cost or
   impact, date needed.
6. **Appendix**: Verified / Check lists, definitions and method, sources. Detail tables go here.

Optional sections: Customers or Market, Operations, People, Financial statements. Add a tab for each
only when the board asked for it.

## Rules

- The answer is in the first card. If the reader asks "so what?" after the summary, rewrite it.
- Three messages, not seven. Each has a number.
- Every KPI shows a comparison. A value alone is trivia.
- Every projection shows a range. A single line implies certainty the model does not have.
- Targets and reference lines come from an approved plan, cited in the caption.
- Numbers in the summary equal numbers in the body. Check each one.
- Print preview matters: sections avoid page breaks, controls are hidden, charts keep their data
  in nearby text.
- Also apply the shared rules in content-rules.md §Avoid, all document types.

## Avoid

- Activity lists ("we held 12 meetings") with no result.
- Charts without a finding as the title.
- Red and green as the only signal. Pair them with the tag or the sign.
- Unlabelled assumptions.
