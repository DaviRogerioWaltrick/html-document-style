# Charts and projections

`base.js` provides three inline-SVG helpers (bar, line, stacked), driven by segmented controls where
needed (ext). For anything they do not cover, draw inline SVG with the same conventions. If the `dataviz` skill is available in the
session, consult it for complex or novel charts.

## Choose the chart

| Question | Chart | Helper |
|---|---|---|
| How do a few categories compare, or does a value pass a target? | Bar, zero baseline, optional reference line | `Doc.bar` |
| How does a measure change over time, or actual against plan? | Line, 1 to 4 series | `Doc.line` |
| What is the range of outcomes around a base case? | Line with a band | `Doc.line` with `band` |
| What is the composition of a total, period by period? | Stacked bar | `Doc.stacked` |
| Which resource runs out first, in what order? | Stacked timeline | Custom SVG |
| How does a total bridge from one value to another? | Waterfall | Custom SVG, or a table with `.pos`/`.neg` |
| Exact values matter more than shape | Table | `<table>` |

Avoid pie charts, 3D, dual axes, and more than seven series. A table beats a chart for fewer than
four numbers.

## Helper API

All helpers take a container id (or element) and an options object, and draw into it. They read
colours from the tokens, so dark mode and print follow automatically. Set `Doc.cfg.symbol` once
(`"$"`, `"€"`, `"£"`; default `$`). Use `valueFmt` and `axisFmt` for other units, such as percent:
`axisFmt: v => v + "%"`.

```js
Doc.bar("id", {
  label: "Projected revenue at Dec 2031 by option",           // aria-label: state the finding
  items: [{label: "$8,000 a month", value: 1297336}, ...],
  ref: {value: 1e6, label: "$1M reference"},                  // dashed goal line
  colorBy: v => v >= 1e6 ? "var(--bar2)" : "var(--bar)"       // highlight rule, or item.color
});

Doc.line("id", {
  label: "...", x: ["Jan","Feb",...],
  series: [{name: "Actual", values: [...]}, {name: "Plan", values: [...], dash: true, color: "var(--c5)"}],
  band: {name: "Downside to upside", low: [...], high: [...]},
  ref: {value: 6e6, label: "Target $6.0M"},
  zero: false,            // true forces the axis to include 0
  endLabels: true         // direct labels at the line ends
});

Doc.stacked("id", {label: "...", x: ["Q1","Q2"], series: [{name: "Product", values: [..]}, ...]});
```

Use `null` in a series for a missing point. The line breaks there.

## Rules

1. **Title states the finding.** "Revenue ran above plan in five of six months", not "Revenue by
   month". Put it in `.fig-title` and in the `aria-label`.
2. **One message per chart.** Split charts that carry two.
3. **Zero baseline for bars.** Lines may use a tighter axis. State it when the axis does not start
   at zero and the slope could mislead.
4. **Highlight with colour, label with text.** The "at or above the goal" bars use `--bar2`, the rest
   `--bar`, and the legend says so. Never rely on colour alone: direct labels and `<title>` carry
   the values.
5. **Series order and colour.** `--c1` to `--c7` in order. Plan or comparison series use a dashed
   line. The reference line is dashed `--goal`.
6. **Label the lines directly** at their end points (`endLabels`). Keep a legend as well.
7. **Same data in text.** Place the figures in a table, a note or the caption near the chart. The
   printed page loses the controls, so the default state must tell the whole story.
8. **Source and as-of date** in the `figcaption`. Placeholder charts say "Illustrative placeholder
   values."
9. **Controls**: at most three segmented controls per chart. Re-render the chart and its note
   together. Re-render chart, note and table on every change.
10. **Size**: charts fill the card width at a 720-wide viewBox. Labels are 12px in viewBox units. On a
    phone they shrink, so keep category labels under 14 characters.

## Projections and scenarios

Projection charts and tables follow these conventions.

- **Label the status.** "Projection, not forecast." Put it in the caption and the Method block.
- **Scenarios side by side**: base, downside, upside, or the named cases (for example the two
  outcomes of a pending regulation). Show the spread as a band or as separate bars. Name the case in the chart
  title or the control.
- **Assumptions table next to the projection.** Columns: parameter, each scenario, basis. Mark each
  row "anchor: source" or "assumption". Without it the chart cannot be checked.
- **Reference line** for the target. If the target is under review, say so ("a reference only").
- **Sensitivity**: a small table showing the effect of a one-step change in the two or three drivers
  that matter most.
- **Break-even**: where a decision turns on a threshold, state the threshold ("matches the loan when
  the savings rate equals 11.5%").
- **Nominal and real**: state the basis. Give the real equivalent of the headline figure.
- **Stress cases**: include at least one case the author did not hope for. Mark
  expectation cases and stress cases in the table.
- **Model gaps**: list what the model leaves out in the Method and limits block.
- **Reconcile**: a projection's starting point equals a figure in the position section. State both.
- **Data**: keep model output in one `const DATA = {...}` object near the script, generated by a
  script when possible, and cite the script in the footer ("the projection script sits in
  the project folder").
