# Business case

- **Purpose**: justify an investment or project and ask for approval.
- **Reader**: an approver who weighs cost, return, risk and alternatives.
- **Length**: 7 to 9 sections. Sticky tabs.
- **Start from**: `template-exec-report.html`.

## Sections, in order

1. **Summary**: `.ask` with the approval requested and the amount. KPI tiles: investment, payback
   period, net present value or return (only if computed), main risk. One callout on the biggest
   uncertainty.
2. **Problem and opportunity**: the current state in numbers, the cost of doing nothing.
3. **Options**: do nothing, recommended, at least one alternative. Table with cost, benefit, risk,
   time to value. The recommended row takes `.hl`.
4. **Financials**: cost table (one-time and recurring), benefit table, cumulative cash flow chart
   (`Doc.line` with a zero reference line showing the break-even point), and the method for any
   NPV or payback figure with the discount rate named.
5. **Scenarios and sensitivity**: base, downside, upside with the assumptions table (anchor or
   assumption). Sensitivity to the two or three drivers that matter. Break-even threshold stated.
6. **Risks and mitigations**: table with rating, exposure, owner, mitigation.
7. **Plan and milestones**: phases, dates, owners, decision gates.
8. **Decisions requested**: what, who, when.
9. **Appendix**: Verified / Check lists, definitions, sources.

## Rules

- Every benefit has a source and an owner who agrees to own it. Mark unowned benefits.
- Show the cost of doing nothing, with its own number.
- State the time value assumptions (discount rate, horizon). Do not show NPV, IRR or payback unless
  computed from stated inputs. Show the inputs.
- Include a downside case that the author does not want. Include the break-even.
- Separate hard savings from soft benefits in the benefit table.
- Contingency and unknown costs appear as a line item, not as a footnote.
- Also apply the shared rules in content-rules.md §Avoid, all document types.
