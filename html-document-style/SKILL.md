---
name: html-document-style
description: >-
  House style for self-contained HTML documents: analysis pages,
  C-level reports with projections and graphs, slide decks, decision memos, proposals,
  status reports, business cases, SOPs, postmortems, audit reports, project charters and
  KPI dashboards. Use whenever the user asks for an HTML page, report, deck, one-pager,
  dashboard or any business document delivered as HTML, or asks to restyle an existing
  one. Also use when the user asks which format or document type suits a purpose or audience,
  asks for a recommendation on how to present something, or asks to turn notes or data into
  something presentable without naming a format. Gives the shared design system (tokens,
  components, inline-SVG charts, dark mode, print), a per-document-type structure, and a build
  and verification routine.
---

# HTML Document Style

One visual system, several document types. The system is one set of fonts, sections, colours and layout. Every document type reuses it
and changes only the structure and the density.

The system is organization-neutral. Brand colours, language, currency, tone and house rules come from the
requester and, when present, a profile (`.skill-profiles/html-document-style.md` in the working project). A brand supplied
by the user replaces the default tokens in a `<style>` block; the structure stays. See "Profile" below.

The templates passed a render test (Chrome headless, light, dark, print to PDF). The chart helpers
(`Doc.bar`, `Doc.line`, `Doc.stacked`) and `build.py` passed that test too, but no real
deliverable built with them has been reviewed yet.

## Profile (optional configuration)

Look for a profile in this order: a path the user names, then `.skill-profiles/html-document-style.md` in the working project, then none. A profile may set:

| Field | Default |
|---|---|
| Brand tokens (colours, font stack) | The tokens in `assets/base.css`, overridden in a `<style>` block, never by editing `base.css` |
| Language | The language of the request |
| Currency symbol and locale | `$` and `en-US` (`Doc.cfg.symbol`, `Doc.cfg.locale`) |
| Tone and prose rules | `references/content-rules.md` |
| Publishing rule | Local file only. Publish to a host or to claude.ai only with the user's approval for that document |
| Confidentiality line for business documents | Ask the user when unknown |

Template: `references/profile-template.md`.

The user's explicit instruction in the conversation overrides the profile for that run. A project `CLAUDE.md` with standing rules counts as part of the profile.

## When to use

- The user asks for an HTML page, report, deck, dashboard, memo or similar, or asks which format fits.
  Apply this style after the analysis in Step 0.
- The user supplies another style or brand. Follow that instead and use this skill only for structure.
- The output is a Word, PDF-only or slide file for a tool such as PowerPoint. Use the matching
  skill (`docx`, `pptx`, `pdf`). This skill can still produce a PDF by printing the HTML.
- The page will be published as an Artifact on claude.ai. Keep this style, but follow the Artifact
  tool's own contract for publishing. Do not publish without the user's approval.

## Step 0: Analyze the request

Run this before choosing a type or reading a reference. State the answers in two or three lines in
the reply to the user. Do not skip a line.

1. **Ask**: what the user requested, in one sentence.
2. **Audience**: who will read it (the user, a mentor, a board, a client, a team). Write "unknown" if not stated.
3. **Purpose**: what the reader should know, decide or do afterwards.
4. **Source material**: what the user supplied (files, pasted data, notes) and what they did not.
5. **Facts**: verified (with source) and still to check or missing. Keep the two lists separate.
6. **Delivery format**: HTML, or Word, PDF or PowerPoint (use the `docx`, `pdf` or `pptx` skill).
7. **Opinion asked**: whether the user asked for a recommendation ("which format", "what do you
   suggest", "what is the best way to present this"), or named no type and more than one fits.
8. **Print or PDF needed**: ask the user only when the answer would change the recommendation, for
   example when choosing between a deck and a decision memo, or when he asks for a one-pager. When
   you do not ask, state the print assumption you used. A clear type needs no question.

Then take one path:

- **Clear type, no opinion asked**: confirm the type in one line ("Type: executive report, for the
  board, from the data you pasted.") and continue to the Workflow. Do not wait.
- **Opinion asked, or no type named and several fit**: go to Step 0b and stop.
- **A required fact is missing** (client name, price, data): ask for it before building. Do not invent it.

"One-pager" names a length, not a purpose. Infer the purpose from the request. A decision requested
points to the decision memo. Winning agreement from a client points to the proposal. A progress
update points to the status report. If the purpose is not clear, treat the request as open and go
to Step 0b.

## Step 0b: Propose the document option

Compare the types with the decision-criteria table below. Write a proposal of 8 to 12 lines in this
format:

> **Recommendation**: [type], from `doc-types/[file]`.
> **Reasons**: [two or three, tied to audience, purpose, length, interactivity or print need. Cite what the user told you or what the type guides state.]
> **Alternative**: [type]. **Trade-off**: [what the alternative gains and what it costs against the recommendation.]
> **What I still need from you**: [missing facts, from the Step 0 lists.]
> Which option do you prefer?

State what you could not verify. A recommendation rests on what the user told you and on the reference
files, and the reply says so.

**Stop rule.** After the proposal, stop. Do not read a template, build or write a file until the user
chooses.

- If the user answers "you decide", build the recommended option and say in one line that the choice was delegated.
- If the user's answer changes the audience or the purpose, return to Step 0.
- Once the user has approved a type in this conversation, do not repeat the analysis or the proposal.

**Decision criteria.** Audience, purpose and length come from the type guides. The interactivity and
print-need cells are defaults.

| Type | Audience | Purpose | Length | Interactivity | Print need |
|---|---|---|---|---|---|
| Analysis page | One decision-maker who knows the context | Situation, options, projection, decisions | 6 to 11 sections | Segmented controls on projections | Moderate |
| Executive report | CEO, board, investors | Result, outlook, decisions needed | 5 to 7 sections | Charts, no controls in the template | High |
| Deck | Live or screen-share audience | Present an argument, leave a printable record | 8 to 15 slides | Slide navigation only | One 16:9 page per slide |
| Decision memo | One person or a small group | One decision, fast | 1 to 2 screens | None | One printed page |
| Proposal | A buyer comparing alternatives | Agreement to scope, price, timeline | 6 to 8 sections | None | Likely forwarded or printed |
| Status report | Sponsor, manager or board on a schedule | Progress against plan, risks, help needed | 4 to 7 sections | None | Low |
| Business case | An approver weighing cost, return, risk | Justify an investment, ask approval | 7 to 9 sections | None | Moderate |
| SOP / playbook | The person doing the work | Repeat a process the same way | As long as needed | Tabs per phase | May be printed |
| Postmortem | Team, sponsor, future readers | What happened, why, what changes | 6 to 8 sections | None | Low |
| Audit report | The owner who will act, plus a sponsor | Ranked findings with fixes | 6 to 9 sections | None | Low |
| Project charter | Sponsor, team, stakeholders | Agree scope, goals, owners, schedule | 7 to 10 sections | None | Moderate |
| Dashboard | A manager who checks it often | Scorecard of KPIs at a date | 1 to 3 screens | Snapshot only | Low |

Rule of thumb: choose the shortest type that carries the decision. Choose a deck only when the
content will be presented live. Choose a decision memo only when one decision is requested.

## Workflow

1. **Analyze, then identify the type.** Complete Step 0. Map a clear request to a type with the
   router below. For an open request or an opinion request, follow Step 0b and wait for the user.
2. **Read** `references/content-rules.md` and the matching file in `references/doc-types/`. Read
   `references/charts.md` if the document has any graph or projection.
3. **Collect the facts, then split them.** Write two lists: verified (with source) and still to
   check. Do not blur them. Every number in the document traces to a source the user can open, or is
   labelled as an assumption. Never invent data. If the request contains no usable data, ask the user for it before building.
   Use `[[placeholder]]` only for values the user has promised to supply, and list them at delivery.
4. **Outline first.** List the sections in order, with each section's one-sentence message. Show
   the outline to the user when the document is large or the audience is external. Do not repeat the
   analysis or the proposal when the user has already approved a type in this conversation.
5. **Build from a template.** Copy the nearest file from `assets/` (`template-analysis-page.html`,
   `template-exec-report.html`, `template-deck.html`). Delete sections the document does not need.
   Do not edit `base.css`, `base.js`, `deck.css` or `deck.js` for a single document. Add document
   rules in a `<style>` block after the link.
5a. **Restyle.** When the user asks to restyle an existing page, read the whole file first. Keep its
   content, figures and wording unchanged. Apply the `base.css` tokens and components. Write the
   result to a new file and leave the original untouched. Report anything you changed other than style.
6. **Inline and check.**
   `python3 <skill-dir>/scripts/build.py source.html output.html` writes one self-contained file
   and exits with an error if a `[[placeholder]]` remains, a network reference exists, or the
   title, viewport or language is missing. A placeholder that the user promised to fill makes the build
   exit with an error by design: deliver the output anyway and list each remaining placeholder.
7. **Look at it.** Render the output in Chrome headless, light and dark, and print to PDF.
   Commands are in `references/design-system.md`, section "Verification". Fix what you see.
   Report anything you could not render.
8. **Deliver.** Give the user the output path, the verified and to-check lists, every assumption, and
   anything left as a placeholder. Keep the source file next to the output.

## Core principles

1. **Answer first.** The summary opens the document and carries the conclusion, the key numbers and
   the decision requested. Detail follows.
2. **Self-contained.** One `.html` file. System fonts, inline CSS and JS, inline SVG charts. No CDN,
   no web fonts, no images fetched from the network. The file works offline and prints.
3. **Tokens, not hex codes.** Colours come from the CSS variables in `base.css`. A document never
   hard-codes a colour. Dark mode and print then work without extra effort.
4. **Cards in a fixed order.** Header band, sticky tab nav, then one card per section. Each card has
   an `h2`, a muted lede, then content. Section order follows the reader's questions.
5. **Numbers are right-aligned, tabular and labelled.** Currency symbol or unit, as-of date and
   source sit with the figure. Negative values use a true minus sign.
6. **Status uses tags and callouts, not prose.** `.tag` for state, `.note` for risk and constraint.
   Colour is never the only signal. The tag text carries the meaning.
7. **Charts state the finding.** The chart title is the conclusion. One message per chart. Every
   chart has a source line, an as-of date and a table or text that carries the same data.
8. **Separate what is known from what is assumed.** Documents with analysis include a Verified /
   Check pair of lists and a Method and limits block. Projections are labelled as projections.
9. **Interactivity only where it answers a question.** Segmented buttons switch a scenario or a
   period. At most three controls per chart. The default state tells the full story without a click.
10. **Accessible and responsive.** Semantic headings, `aria-pressed` on toggles, `role="img"` with an
    `aria-label` on charts, visible focus, 16px side gutters, no horizontal page scroll at 390px.

## Document-type router

Use this table to map a clear request to a type. It does not choose a type when the request is
open. For that case use the decision-criteria table in Step 0b.

| Request | Type | Reference | Starting template | Navigation |
|---|---|---|---|---|
| Analysis, plan or review with decisions and projections (the net worth page) | Analysis page | `doc-types/analysis-page.md` | `template-analysis-page.html` | Sticky tabs |
| Report for a CEO, board or investors, with projections and graphs | Executive report | `doc-types/executive-report.md` | `template-exec-report.html` | Sticky tabs |
| Presentation, pitch, walkthrough | Deck | `doc-types/deck.md` | `template-deck.html` | Slide keys |
| One page to get a decision | Decision memo | `doc-types/decision-memo.md` | analysis page, trimmed | None |
| Offer to a client or partner | Proposal | `doc-types/proposal.md` | analysis page | Tabs if 5+ sections |
| Weekly, monthly or quarterly update, QBR | Status report | `doc-types/status-report.md` | exec report | Tabs if 5+ sections |
| Investment or project justification | Business case | `doc-types/business-case.md` | exec report | Sticky tabs |
| Procedure, runbook, playbook | SOP / playbook | `doc-types/sop-playbook.md` | analysis page | Sticky tabs |
| Incident or project review | Postmortem | `doc-types/postmortem.md` | analysis page | None or tabs |
| Findings from a review of a site, process or account | Audit report | `doc-types/audit-report.md` | analysis page | Sticky tabs |
| Scope, plan, roadmap, RACI | Project charter | `doc-types/project-charter.md` | analysis page | Sticky tabs |
| Live-looking scorecard of KPIs | Dashboard | `doc-types/dashboard.md` | exec report | Light tabs |

Navigation rule: three sections or fewer, no tab bar. Four to twelve, sticky tabs. More than
twelve, split the document or group the sections.

## Quality checklist

Run it before delivery. Report any item that fails.

- [ ] Step 0 was stated in the reply. Step 0b was followed, and the user's choice received, when they asked for an opinion or named no type.

- [ ] The first card answers the reader's question and names the decision, if one exists.
- [ ] Every figure has a unit, a date and a source, or an "assumption" label.
- [ ] Verified and to-check lists exist where the document makes claims, and they stay separate.
- [ ] No placeholder text remains (`build.py` passes).
- [ ] No colour value outside the tokens. No external URL except visible source links.
- [ ] Light, dark and print renders look correct. No clipped text, no overlapping chart labels.
- [ ] Each chart has a finding as its title, a source line, and an as-of date.
- [ ] Tables scroll inside `.tscroll` on narrow screens. The page itself does not scroll sideways.
- [ ] Prose follows `content-rules.md` and, when installed, the `stop-slop` skill (documents are in its scope).
- [ ] Personal or financial documents carry `noindex` and are not published without the user's approval.

## Files

- `assets/base.css`, `assets/base.js`: design system and shared behaviour.
- `assets/deck.css`, `assets/deck.js`: slide layout and navigation.
- `assets/template-*.html`: three starting points.
- `scripts/build.py`: inline and check.
- `references/design-system.md`: tokens, type, components with markup, verification commands.
- `references/content-rules.md`: voice, numbers, labels, the two-list rule.
- `references/charts.md`: chart choice, helper API, projection conventions.
- `references/doc-types/*.md`: structure for each document type.
