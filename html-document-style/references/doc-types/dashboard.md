# KPI dashboard

- **Purpose**: a scorecard that shows where a set of measures stands against targets at a point in time.
- **Reader**: a manager who checks it often and wants to see what moved.
- **Length**: one to three screens, light tabs when there are three or more groups.
- **Start from**: `template-exec-report.html`, keeping the header, KPI tiles, figures and tables.
- Static file: the data is a snapshot in the page. A dashboard that refreshes needs a data source,
  which this skill does not provide. For a live page, use the Artifact tool with its data capabilities,
  after the user approves publishing.

## Structure

1. **Header band** with the as-of date and data source in badges. The date is the first thing the
   reader should see, since the data is a snapshot.
2. **Headline row**: six KPI tiles. Each tile has the value, the delta against the previous period
   (`.d up`, `.d down`, `.d flat`), and the target in the context line.
3. **Groups**: one card per group of measures (for example Revenue, Delivery, People). Each card has
   a small table (measure, actual, target, variance, status tag) and one chart that states the
   finding for the group.
4. **Exceptions**: a card listing measures outside tolerance, with owner and next step. It sits
   directly below the headline row.
5. **Definitions and sources**: how each measure is computed, its source system, and its refresh
   date.

## Rules

- Example status thresholds: Green at or above 100% of target, Amber 90% to 99%, Red below 90%.
- Every tile has a comparison. Every chart has a period and a source.
- Limit the page to what the reader acts on. Remove measures nobody owns.
- The tag text carries the status, so the page reads correctly in print and for colour-blind readers.
- Put the snapshot date in the file name and the header, and keep older snapshots.
- Also apply the shared rules in content-rules.md §Avoid, all document types.
