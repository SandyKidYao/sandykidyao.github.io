---
version: 2
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: ["src/pages/blog/index.astro","src/pages/projects/index.astro","src/layouts/BlogPost.astro"]
---

# Home, archive and projects

Mode: Read. Keep all article content, existing article URLs and RSS. The visual language is SKVL-1 (see DESIGN.md); global.css composes only `--vl-*` tokens. No personal biography, no hero introduction, no personal/professional switching.

## Direction contract

THESIS: Lines plus one point (黑白灰的线，加一个有颜色的点). A quiet index of writing and small independent software projects, where color gathers only on what matters most right now.
OWN-WORLD: SKVL-1 cool grays (`--vl-bg` page, `--vl-surface` cards and cover grounds, 1px `--vl-line` / `--vl-line-soft` rules) with one blue accent point (#3659b5 light, #658dee dark, tuned separately rather than inverted). IBM Plex Sans / Plex Mono with system Chinese fonts, weights 400 and 500. Generated geometric line covers inlined so they follow the theme, each with exactly one accent point. Original project icons sit beside names. No shadows, no gradients.
STORY: Read the latest posts, browse projects, open articles, project pages or source repositories. Full lists live on the archive pages (tag filter on the blog archive).
FIRST VIEWPORT: 80px header on a soft rule: muted kaomoji plus SandyKid with the accent dot, muted text nav (current page in ink with a 1.5px accent underline), bordered theme button with SKVL-1 monitor/sun/moon icons. Then "最近的文章" with a muted tabular-numeral count ("共 N 篇") and an arrow link to /blog/: at most four article cards in four columns, the newest carrying the "最新" accent running mark. Hover turns the cover border accent and underlines the title; nothing scales.
BELOW: A full-width soft rule, then "项目" with its count and arrow link to /projects/: at most four bordered surface project cards in two columns. Footer in mono 12px with 设计语言 (/skvl/), GitHub, RSS.
RESPONSIVE: Articles 2 columns at <=1000px, 1 at <=600px; projects 1 column at <=680px; header 64px and wrapping at <=600px with the GitHub nav link hidden; 44px targets on coarse pointers.
FORM: Vertically stacked sections; open article cards with bordered 16:9 covers; bordered project cards.
