#!/usr/bin/env python3
"""Inline local CSS and JS into one self-contained HTML file, then check for network references.

Usage:  python3 build.py SOURCE.html OUTPUT.html

A source file links the shared assets like this:
    <link rel="stylesheet" href="base.css">
    <script src="base.js"></script>
Each reference is looked up next to SOURCE first, then in ../assets/ of this skill.
References that start with http(s):// are left alone and reported as warnings, because a finished
document should load nothing from the internet.
"""
import re
import sys
from pathlib import Path

ASSETS = Path(__file__).resolve().parent.parent / "assets"

LINK = re.compile(r'<link\s+rel="stylesheet"\s+href="([^":]+)"\s*/?>', re.I)
SCRIPT = re.compile(r'<script\s+src="([^":]+)"\s*></script>', re.I)
EXTERNAL = [
    (re.compile(r'<(?:link|script|img|iframe|source)\b[^>]*\b(?:src|href)="(https?:)?//[^"]+"', re.I), "external resource tag"),
    (re.compile(r'@import', re.I), "@import"),
    (re.compile(r'url\(\s*["\']?(?:https?:)?//', re.I), "url() to the network"),
]


def find(name: str, src_dir: Path) -> Path:
    for base in (src_dir, ASSETS):
        p = base / name
        if p.is_file():
            return p
    sys.exit(f"error: cannot find {name!r} next to the source or in {ASSETS}")


def build(src: Path, out: Path) -> None:
    src_dir = src.parent
    html = src.read_text(encoding="utf-8")
    html = LINK.sub(lambda m: f"<style>\n{find(m.group(1), src_dir).read_text(encoding='utf-8')}</style>", html)
    html = SCRIPT.sub(lambda m: f"<script>\n{find(m.group(1), src_dir).read_text(encoding='utf-8')}</script>", html)
    out.write_text(html, encoding="utf-8")

    warnings = [label for rx, label in EXTERNAL if rx.search(html)]
    for tag in ("<title>", 'name="viewport"', 'lang="'):
        if tag not in html:
            warnings.append(f"missing {tag}")
    left = re.findall(r"\[\[[A-Za-z][^\]\n]*\]\]", html)
    if left:
        warnings.append(f"{len(left)} unfilled [[placeholder]] left, first: {left[0]}")

    print(f"built {out} ({out.stat().st_size / 1024:.1f} KB)")
    for w in warnings:
        print(f"warning: {w}")
    if warnings:
        sys.exit(1)


if __name__ == "__main__":
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    build(Path(sys.argv[1]), Path(sys.argv[2]))
