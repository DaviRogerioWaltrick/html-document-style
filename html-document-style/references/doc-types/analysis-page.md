# Analysis page

The default type for a situation-and-options document.

- **Purpose**: lay out a situation, the options, the projection and the decisions, so one person can
  decide and act.
- **Reader**: the person who commissioned it, or a single decision-maker who knows the context.
- **Length**: 6 to 11 sections. About 10 screens.
- **Start from**: `assets/template-analysis-page.html`. **Navigation**: sticky tabs.

## Sections, in order

| # | Section (tab label) | Content |
|---|---|---|
| 1 | Summary | Lede with the situation and the recommendation. Four to six KPI tiles. One "Main risk" callout with numbers. "What the document says" as three to six bold-led bullets. |
| 2 | Position (situation and question) | Where things stand now and what must be decided. A change-since-last-period table (before, now, change, total row) beside a table of the largest line. Source and as-of date in the lede. |
| 3 | Key figures | The numbers the decision rests on: KPI tiles, and a table of inputs with an "anchor: source" or "assumption" label on each row. |
| 4 | Scenarios | Low, base and high cases. A parameters table (parameter, each scenario, basis) and a segmented control with a chart of the result per case (`Doc.bar`, or `Doc.line` with a band). |
| 5 | Options | The options compared in one table (cost, result, reason) with the recommended row highlighted, plus a rule or threshold that separates them. A bridge between two values can be a table with `.pos`/`.neg` rows or custom SVG (see `charts.md`). |
| 6 | Projection | Segmented controls (scenario, start period, assumption), a chart against a reference line, a note that updates with the control, a table of all start periods, and Method and limits. |
| 7 | Risks and unknowns | Outside factors that move the scenarios (for example a regulation, a rate change or a market event), each with the size of the effect. Rules the owner accepted, written as indicator, threshold and action. |
| 8 | Decisions (recommendation) | The recommended option with its reasons, then a numbered table: decision, answer, status tag (Decided, Open, Unverified). |
| 9 | Verified / Check | Two lists side by side, never merged. |
| 10 | Dates (next steps) | Date, event, action. Every row has an action. |
| 11 | Sources | Links with publisher and title. |

Drop sections 3, 4, 6 or 7 when the topic has no equivalent. Keep 1, 2, 8, 9 and 10 almost always.

## What makes it work

- The summary holds the whole argument. A reader who stops there still acts correctly.
- Every projection has controls for the inputs that move it most, and a default that tells the story.
- Rules the owner accepted are written as indicator, threshold and action, so they can be applied
  later without a new discussion.
- Statuses on decisions separate "Decided" from "Unverified" flags, so a decided item
  built on an unverified premise stays visible.
- The footer states the file loads nothing from the internet and names where the model lives.

## Avoid

- Prose paragraphs longer than four lines. Convert to a list or table.
- A projection with no assumptions table.
- Decisions without a status, or dates without an action.
