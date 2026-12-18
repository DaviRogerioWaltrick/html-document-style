# Content rules

These are the default rules. They come from common good practice for business documents. A profile or the user's standing instructions (for example a project `CLAUDE.md`) override any of them. Where a rule is an extension, it says so.

## Voice

- Default tone is formal and professional. Default language is the language of the request (English unless the user says otherwise).
- Documents addressed to the person who commissioned them use "you" and "your" ("Your renewal date is 30 Jun 2027"). Documents
  for other readers use the reader's role ("the Board", "the client"). Use "I" only for the author's
  own judgement ("I set the discount rate at 8%", "my assumptions").
- When a prose-cleanup skill such as `stop-slop` is installed, apply it to all prose in the document: no filler openers, no adverbs, active
  voice, no em dashes, no "not X, it's Y" contrasts, no quotable one-liners. Chat replies about the
  document are outside that rule. Without such a skill, follow the same rules by hand.
- State the fact, then the consequence. "Payroll is $48,000 of the January budget, so non-payroll cuts
  reach little." Do not soften or justify.
- Say what is unknown. "No offer on record." "Single source." "Assumption; no dated quote found."

## Facts: verified, to check, assumed

Rule: keep known and unverified items in two separate lists.

- **Verified**: a fact with a source the reader can open (their own file, a statement, a primary document, a
  dated secondary report). Write the source in brackets or in the same sentence.
- **Check**: a claim that lacks a source, a number that does not reconcile, an expectation with no
  evidence, or a date taken from one outlet. State what would verify it.
- **Assumption**: a model input that is a choice, not a fact. Label it "assumption" in the table
  where it appears. When some inputs tie to a source, mark those "anchor" and name the source.
- A source type goes with every fact: primary (company filing, statement, government data),
  secondary (press, analyst note), or the user's own statement.
- Never state a fact about the user or their organization that is not in their files. Ask, or write `[[confirm with owner]]`.
- Do not fabricate figures, quotes, sources or dates. Placeholder data in a template is marked
  "Illustrative placeholder values" in the figure caption until replaced.

## Numbers

- Thousands separators. Currency symbol or ISO code before the number (`$614,764`, `EUR 4.8M`).
  Pick one convention per document and say so once if the reader could be unsure.
- Two decimals for statement-level amounts (`$2,570.06`), none for headline KPIs (`$614,764`),
  one decimal for percentages (`6.2%`), two when the second decimal matters (`9.79%`).
- Negative numbers use the minus sign `&minus;` (U+2212), not a hyphen. Variances carry an explicit
  `+` when positive.
- Compact forms (`$4.8M`, `$72k`) in KPI tiles and chart axes only. Tables show full values.
- Percent change names its base: "+6.2% vs plan", "−1.5 pts vs plan" (points for rate differences).
- Dates: `12 Mar 2030` in text and tables, `Mar-30` on a chart axis, `Q3 2030` for quarters.
  Every dataset has an as-of date in a badge or caption.
- Nominal against real: say which. If a goal is nominal, state its real equivalent under a named
  inflation assumption.
- Units in column headers, not repeated in every cell: "Amounts in thousands of dollars."

## Structure of a page

1. Header: title with period, owner and purpose line, up to four badges.
2. Summary first: lede (two sentences), KPI tiles, one callout for the main risk, three to five
   findings as bold lead-in plus one sentence.
3. Evidence sections, ordered by the reader's questions (where things stand, what the options are,
   what happens next).
4. Decisions or requests, as a table with a status tag per row.
5. Verified / Check pair of lists.
6. Key dates table (date, event, action).
7. Sources list, then the footer.

Skip a section when it has nothing to say. Do not pad.

## Writing tables and lists

- A table has a purpose stated in the section lede or an `h3`. No table without a heading.
- Column order: identifier, description, numbers, status or reason last.
- A list item that opens with a bold label ends with a full sentence. Two to six items per list.
- Findings name the actor and the number: "Option B reaches the $1M target if funding
  starts by about April 2030."
- Action wording: verb first, with the owner and date required by §Avoid, all document types ("Move the reserve to the 4.5% account", "Ask the vendor for the
  extension in December").

## Avoid, all document types

Each doc-type file in `doc-types/` points here. These rules apply to every document type.

- Do not leave an action, decision, risk, ask or milestone without one named owner and a date. An item
  without both is not an action.
- Do not use a status, severity or rating tag without a definition. Define each scale once, show the
  definitions in a footnote or appendix, and apply them the same way everywhere.
- Do not state a benefit, outcome or success measure without its baseline. If none exists, write
  "baseline to be measured by [date]".

## Sources

- List sources at the end as links with publisher and title. Each link text names what it supports.
- Mark secondary sources in the section that uses them ("Sources are secondary outlets unless stated").
- Do not link a source the author did not open.

## Method and limits block (required for any projection)

Cover: the model period and what stays flat; what the model excludes; which inputs are anchors and
which are assumptions; what the model cannot say. Close with the sentence "Projections come from a
model with stated assumptions and are not forecasts."

## Disclaimers

- Documents with illustrative figures: "Prepared for [audience]. Figures are illustrative."
- Business documents: a confidentiality line chosen by the author. Ask when unknown.

## Privacy and distribution (ext)

- Documents with personal, financial or client data carry `<meta name="robots" content="noindex, nofollow">`.
- Never read or quote `.env` files or credentials, and never paste them into a document.
- The file stays local. Publishing to claude.ai, Vercel or any host needs the user's explicit approval
  for that document.
