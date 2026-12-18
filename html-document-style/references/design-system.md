# Design system

Source of truth is `assets/base.css`. This file explains it and shows the markup. Values marked
(ext) are extensions of the base set.

## Tokens

| Token | Light | Dark | Use |
|---|---|---|---|
| `--bg` | #f5f6f8 | #10161d | Page background, KPI tile fill |
| `--surface` | #ffffff | #18212b | Cards, nav, table background |
| `--ink` | #1b2430 | #e6ebf1 | Body text |
| `--muted` | #5b6675 | #9aa7b6 | Ledes, captions, axis text, table headers |
| `--line` | #dde1e7 | #2b3746 | Borders, grid lines, row rules |
| `--brand` | #12355b | #1d4a7c | Header band, active segment button |
| `--accent` / `--accent-soft` | #0b7a75 / #dff2f0 | #3cb3ab / #16363a | Active tab, default callout, highlighted row |
| `--ok` / `--ok-soft` | #1d7a46 / #e3f4ea | #5cc38a / #17301f | Favourable, decided, verified |
| `--warn` / `--warn-soft` | #9a6200 / #fdf1d8 | #e3b25a / #352a12 | Caution, open, to check |
| `--bad` / `--bad-soft` | #a63030 / #fbe6e6 | #ef8a8a / #3a1d1d | Unfavourable, high risk |
| `--info` / `--info-soft` | #1f5fa8 / #e4eefa | #7ab2ec / #162a40 | Links, neutral state |
| `--bar`, `--bar2`, `--goal` | #12355b, #0b7a75, #a63030 | #5b9bd8, #3cb3ab, #ef8a8a | Chart bars and the reference line |
| `--c1` to `--c7` | navy, blue, teal, green, amber, orange, red | lighter equivalents | Chart series, in this order |

Dark mode applies in two ways: the OS preference, and the Theme button (`data-theme` on `<html>`).
The theme choice lives in memory only. The page does not use `localStorage`.

## Typography

- Font: `system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`. No web fonts.
- Body 15px, line height 1.55. Tables 14px. Captions and `.small` 12.5px.
- `h1` 26px in the header band. `h2` 20px. `h3` 15.5px.
- KPI value 22px bold. KPI label 12px uppercase with 0.4px letter spacing. Table headers 12px
  uppercase, 0.35px.
- Numbers in tables use `font-variant-numeric: tabular-nums` through the `.n` class.
- Deck type scale uses `clamp()` so it follows the viewport (see `deck.css`) (ext).

## Layout

- `.wrap`: max width 1080px, 16px side padding.
- Sections are cards: `--surface`, 1px `--line` border, 10px radius, padding 22px 22px 18px, 18px
  vertical margin. They apply to direct children of `main.page` only.
- `.grid.kpis`: auto-fit columns, minimum 158px. `.cols` (two columns, minimum 340px, one column
  below 420px). `.two` is the same idea at 320px.
- Print: nav, controls and the theme button are hidden. Cards avoid page breaks. The header turns
  white with a black rule.

## Components and markup

### Header band and badges
```html
<header class="top"><div class="wrap">
  <h1>Title, period</h1>
  <p>Owner &middot; what the document decides or explains</p>
  <div class="badges">
    <span class="badge">Draft for decision</span>
    <span class="badge">Data as of [Date]</span>
    <span class="badge">Source: file name</span>
  </div>
</div></header>
```
Badges carry status, data date and source. Keep it to four.

### Sticky tab navigation
```html
<nav class="tabs" aria-label="Sections"><div class="wrap">
  <a href="#summary">Summary</a> <a href="#position">Position</a>
  <button class="theme" id="themeBtn" type="button" aria-label="Toggle colour theme">Theme</button>
</div></nav>
```
Every `href` matches a section `id`. `base.js` highlights the current tab on scroll. Tab labels are
one or two words. The last tab may be shorter than the section title.

### Section card
```html
<section id="summary">
  <h2>Summary</h2>
  <p class="lede">Two sentences of context.</p>
  ...
</section>
```

### KPI tiles
```html
<div class="grid kpis">
  <div class="kpi"><div class="l">Total savings</div><div class="v">$614,764</div>
    <div class="d up">+5.4% vs Sep</div>          <!-- (ext) delta: up, down, flat -->
    <div class="s">Context line</div></div>
</div>
```
Four to six tiles. Each tile has a label, one value, and one context line. A delta goes above the
context line. `up` is green and `down` is red by sign of the effect on the reader, so a cost
increase takes `down`.

### Tables
```html
<div class="tscroll"><table>
  <thead><tr><th>Line</th><th class="n">Before</th><th class="n">Now</th><th class="n">Change</th></tr></thead>
  <tbody>
    <tr><td>Land</td><td class="n">80,000</td><td class="n">100,000</td><td class="n pos">+20,000</td></tr>
    <tr class="total"><td>Net worth</td><td class="n">583,205</td><td class="n">614,764</td><td class="n">+31,559</td></tr>
    <tr class="hl"><td>Recommended option</td>...</tr>
  </tbody>
</table></div>
```
Wrap every table in `.tscroll`. Numeric columns take `.n`. Use `.total` for sums and `.hl` for the
row you want the reader to see. `.pos` and `.neg` colour a variance.

### Tags
`<span class="tag t-ok">Decided</span>`, `t-warn`, `t-bad`, `t-info`. Text of one or two words.

### Callouts
```html
<div class="note"><strong>Main risk.</strong> One or two sentences with a number.</div>
<div class="note warn">...</div> <div class="note bad">...</div>
<div class="note ok">...</div> <div class="note info">...</div>   <!-- ok, info are (ext) -->
```
Open the callout with a bold label. One callout per idea. Do not stack more than two.

### Decision request (ext)
```html
<div class="ask"><div class="l">Decision requested</div><p>Approve X by Y.</p></div>
```
First element of the executive summary in reports, memos, proposals and business cases.

### Segmented controls
```html
<div class="controls"><div class="ctl"><label>Scenario</label>
  <div class="seg" id="ctlScn">
    <button type="button" data-v="a" aria-pressed="true">A</button>
    <button type="button" data-v="b" aria-pressed="false">B</button>
  </div></div></div>
<script>Doc.seg("ctlScn", v => render(v));</script>
```
One button is pressed on load. Controls print as hidden, so the printed page must make sense in
the default state.

### Charts
`Doc.bar`, `Doc.line` and `Doc.stacked` in `base.js` (ext). See `charts.md`.

### Figure wrapper (ext)
```html
<figure class="fig">
  <p class="fig-title">Revenue ran above plan in five of six months</p>
  <div id="perfChart"></div>
  <figcaption>Source: ERP export, [Date].</figcaption>
</figure>
```

### Footer
One paragraph: purpose and limits ("Prepared for [audience]. Figures are illustrative."), the as-of
date, and the line "This file is self-contained and loads nothing from the internet."

## Responsive rules

- 16px gutters on a phone. `.cols` and `.two` become one column below 420px.
- Tab bar scrolls horizontally inside the nav. The page never scrolls sideways.
- Charts scale with the width. Labels shrink with them, so keep chart labels short and test at 390px.

## Accessibility

- One `h1`. Section `h2`. Sub-blocks `h3`. No skipped levels.
- Toggle buttons use `aria-pressed`. Focus outline is 2px `--accent`.
- Charts: `role="img"` and an `aria-label` that states the finding. Bars and points carry `<title>`.
- Contrast: use the token pairs above (`--ok` on `--ok-soft`, and so on). Do not mix them.
- Respect `prefers-reduced-motion` (smooth scroll switches off).

## Verification

Replace the paths. The output directory is a scratch folder.

```bash
# Light render, full page height
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu \
  --hide-scrollbars --window-size=1200,3600 --virtual-time-budget=3000 \
  --screenshot=out/light.png file:///abs/path/out/doc.html

# Dark render: make a copy with the attribute, then screenshot it
sed 's/<html lang="en">/<html lang="en" data-theme="dark">/' out/doc.html > out/doc-dark.html

# Print to PDF (decks give one 16:9 page per slide)
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu \
  --no-pdf-header-footer --virtual-time-budget=3000 --print-to-pdf=out/doc.pdf file:///abs/path/out/doc.html
```

Notes from testing:
- `--blink-settings=preferredColorScheme=1` did not switch the colour scheme in this setup. Use the
  `data-theme` copy.
- Headless Chrome enforces a minimum window width above 390px, so a phone-width screenshot is
  approximate. Check the `max-width: 420px` rules by reading the CSS, or use the Chrome browser
  tools with a resized window.
- Messages about certificate parsing in the log come from macOS and are unrelated to the page.
