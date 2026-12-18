# Audit report

- **Purpose**: report findings from a review of a site, process, account or system, ranked by priority, with the fix for each.
- **Reader**: the owner who will act, and a sponsor who wants the scale of the problem.
- **Length**: 6 to 9 sections. Sticky tabs.
- **Start from**: `template-analysis-page.html`.
- Related skill: `local-service-content-audit` defines audit content for home-service websites. Use it for the findings, and this skill for the page.

## Sections, in order

1. **Summary**: overall rating with tag, KPI tiles (items reviewed, findings by severity, estimated
   effort), a callout on the single most costly finding, and the top five actions.
2. **Scope and method**: what was reviewed, what was not, the date, the sample size, the criteria
   and the tools. Without this the findings cannot be reproduced.
3. **Findings by severity**: table with ID, finding, evidence, severity tag (Critical, High, Medium,
   Low), affected items, fix, effort. Sort by severity, then by effort. Use stable IDs.
4. **Findings by area**: counts by category as a bar chart. The title states the concentration
   ("60% of findings sit in three templates").
5. **Evidence**: examples with location and quotation or screenshot reference for each category.
6. **Action plan**: ordered list or table with owner, effort, date, expected result, grouped as quick
   wins, planned fixes, and decisions needed.
7. **Verified / Check**: findings confirmed against the live system, and findings that need
   confirmation (for example a sampled issue that may be wider).
8. **Appendix**: full item list, definitions of severity, tools and versions.

## Rules

- A finding has evidence, impact and fix. If evidence is missing, put it in the Check list.
- Report counts and the denominator ("38 of 120 pages").
- Separate observation from interpretation. "The pages share 80% of their text" is an observation.
  "Google will treat them as duplicates" is an interpretation, so label it.
- Recommend in priority order. Say what to leave alone.
- Date the audit. Sites and accounts change.
- Also apply the shared rules in content-rules.md §Avoid, all document types.
