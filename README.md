# html-document-style

A Claude Code skill that builds business documents as self-contained HTML files: analysis pages, executive reports, slide decks, decision memos, proposals, status reports and dashboards. They share one design system with inline SVG charts, dark mode and print styles.

## What is inside

| Path | Holds |
|---|---|
| `html-document-style/SKILL.md` | The method: how to pick a document type, check facts and verify the result |
| `html-document-style/references/` | Design tokens, chart rules, content rules and a structure for each document type |
| `html-document-style/assets/` | CSS, JavaScript and three starter templates |
| `html-document-style/scripts/build.py` | Combines a source page and its assets into one HTML file |

## Install

Copy the `html-document-style` folder into `~/.claude/skills/` for all projects, or into `<project>/.claude/skills/` for one project. The build script needs Python 3.

## Build a page by hand

```bash
python3 html-document-style/scripts/build.py source.html output.html
```

## Licence

MIT. See `LICENSE`.
