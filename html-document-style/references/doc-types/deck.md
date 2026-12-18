# Deck

- **Purpose**: present an argument live or by screen share, and leave a printable record.
- **Reader**: an audience in a live or screen-share setting, plus whoever receives the PDF afterwards.
- **Start from**: `assets/template-deck.html` (uses `base.css`, `deck.css`, `base.js`, `deck.js`).
- **Navigation**: arrows, Space, PageUp and PageDown, Home, End. `N` toggles speaker notes.
  Print to PDF gives one 16:9 page per slide.
- Status: new layout, not yet used on a real deck.

## Length and shape

- 8 to 15 slides for a 15 to 30 minute talk. One message per slide.
- Order: title, the answer (with the decision requested), context, evidence slides, options or
  recommendation, risks, next steps and decisions, appendix.
- Section divider slides only in decks over 12 slides.

## Slide types in `deck.css`

| Class | Use |
|---|---|
| `slide title` | Opening slide on the brand colour. Title, one-line subtitle, up to three badges. |
| `slide decision` | The answer or ask. Action title, `.ask` box, up to four KPI tiles. |
| `slide divider` | Section break with `.kicker` and `h2`. |
| `slide` | Standard: `h2` action title, optional `.lede`, then one of: chart plus bullets (`.split.wide-left`), table, KPI tiles, two columns (`.split`), callout. |

Each slide has `<div class="inner">`, then `<div class="foot"><span>Short deck name</span><span class="num"></span></div>`
(the number comes from a CSS counter), then an optional `<aside class="notes">`.

## Rules

1. **The title states the finding.** "Churn fell 1.8 points after the pricing change", not "Churn".
2. **One idea per slide.** If a slide needs two titles, make two slides.
3. **Limits**: up to five bullets of 12 words or fewer, one chart or one table, up to four KPI tiles.
   A table over six rows moves to the appendix.
4. **Charts** carry a source line and an as-of date. The chart helper enlarges labels in slides.
5. **Notes**: the speaker note holds what to say, the source of each number, and the likely
   question. The slide holds only what the audience needs to see.
6. **Verified and open** appear on the closing slide, so the audience sees what is still unchecked.
7. **Appendix** slides carry detail tables and the method. Mark them with a divider titled
   "Appendix".
8. **Print check**: run the PDF export and confirm that no slide overflows and each prints on one
   page. The slide height is fixed at 7.5in in print.

## Avoid

- Topic titles ("Overview", "Results").
- Walls of text, nested bullets, more than one chart per slide.
- Animations. The deck has none, on purpose.
