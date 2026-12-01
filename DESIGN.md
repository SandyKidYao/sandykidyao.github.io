---
name: "SandyKid"
description: "SKVL-1: gray lines with one colored point, for writing and independent software projects."
colors:
  bg: "#f5f5f5"
  surface: "#ffffff"
  fg: "#171717"
  muted: "#6e6e6e"
  line: "#d0d0d0"
  line-soft: "#e7e7e7"
  accent: "#3659b5"
  accent-ink: "#3659b5"
  second: "#bc671c"
  second-ink: "#a75500"
  third: "#7e8901"
  third-ink: "#6c7600"
  danger: "#d7372b"
  danger-ink: "#b8291f"
  dark-bg: "#121212"
  dark-surface: "#1b1b1b"
  dark-fg: "#ebebeb"
  dark-muted: "#9a9a9a"
  dark-line: "#3d3d3d"
  dark-line-soft: "#272727"
  dark-accent: "#658dee"
  dark-accent-ink: "#95b6ff"
  dark-second: "#d07934"
  dark-second-ink: "#f99e5c"
  dark-third: "#8f9b26"
  dark-third-ink: "#b4c253"
  dark-danger: "#ff6b5e"
  dark-danger-ink: "#ff8a80"
typography:
  display:
    fontFamily: "'IBM Plex Sans', 'Noto Sans SC', 'Noto Sans CJK SC', 'Source Han Sans SC', 'PingFang SC', 'Microsoft YaHei', sans-serif"
    fontSize: "40px"
    fontWeight: 500
    lineHeight: 1.2
  headline:
    fontFamily: "'IBM Plex Sans', 'Noto Sans SC', 'Noto Sans CJK SC', 'Source Han Sans SC', 'PingFang SC', 'Microsoft YaHei', sans-serif"
    fontSize: "28px"
    fontWeight: 500
    lineHeight: 1.3
  section:
    fontFamily: "'IBM Plex Sans', 'Noto Sans SC', 'Noto Sans CJK SC', 'Source Han Sans SC', 'PingFang SC', 'Microsoft YaHei', sans-serif"
    fontSize: "22px"
    fontWeight: 500
    lineHeight: 1.35
  title:
    fontFamily: "'IBM Plex Sans', 'Noto Sans SC', 'Noto Sans CJK SC', 'Source Han Sans SC', 'PingFang SC', 'Microsoft YaHei', sans-serif"
    fontSize: "18px"
    fontWeight: 500
    lineHeight: 1.4
  body:
    fontFamily: "'IBM Plex Sans', 'Noto Sans SC', 'Noto Sans CJK SC', 'Source Han Sans SC', 'PingFang SC', 'Microsoft YaHei', sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.7
  article:
    fontFamily: "'IBM Plex Sans', 'Noto Sans SC', 'Noto Sans CJK SC', 'Source Han Sans SC', 'PingFang SC', 'Microsoft YaHei', sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.9
  small:
    fontFamily: "'IBM Plex Sans', 'Noto Sans SC', 'Noto Sans CJK SC', 'Source Han Sans SC', 'PingFang SC', 'Microsoft YaHei', sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.6
  caption:
    fontFamily: "'IBM Plex Sans', 'Noto Sans SC', 'Noto Sans CJK SC', 'Source Han Sans SC', 'PingFang SC', 'Microsoft YaHei', sans-serif"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.75
  label:
    fontFamily: "'IBM Plex Mono', ui-monospace, Menlo, monospace"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.5
  code:
    fontFamily: "'IBM Plex Mono', ui-monospace, Menlo, monospace"
    fontSize: ".86em"
    fontWeight: 400
rounded:
  xs: "1.4px"
  sm: "2.8px"
  md: "5.6px"
  pill: "7px"
  dot: "18%"
spacing:
  space-1: "4px"
  space-2: "8px"
  space-3: "12px"
  space-4: "16px"
  space-5: "24px"
  space-6: "32px"
  space-7: "48px"
  space-8: "64px"
  gutter: "clamp(16px, 4vw, 48px)"
components:
  theme-button:
    backgroundColor: "transparent"
    textColor: "{colors.muted}"
    rounded: "{rounded.sm}"
    width: "36px"
    height: "36px"
  theme-button-hover:
    textColor: "{colors.fg}"
  nav-link:
    textColor: "{colors.muted}"
    typography: "{typography.small}"
  nav-link-active:
    textColor: "{colors.fg}"
  article-cover:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.md}"
    width: "100%"
  card-meta:
    textColor: "{colors.muted}"
    typography: "{typography.label}"
  card-title:
    textColor: "{colors.fg}"
    typography: "{typography.title}"
  latest-mark:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.accent-ink}"
    rounded: "{rounded.dot}"
    width: "7px"
    height: "7px"
  tag:
    backgroundColor: "transparent"
    textColor: "{colors.muted}"
    rounded: "{rounded.pill}"
    padding: "0 {spacing.space-2}"
    typography: "{typography.caption}"
  tag-hover:
    textColor: "{colors.accent-ink}"
  project-card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.md}"
    padding: "{spacing.space-5}"
  project-description:
    textColor: "{colors.muted}"
    typography: "{typography.body}"
  project-website:
    backgroundColor: "transparent"
    textColor: "{colors.fg}"
    rounded: "{rounded.pill}"
    padding: "0 {spacing.space-3}"
  tag-filter:
    backgroundColor: "transparent"
    textColor: "{colors.muted}"
    padding: "{spacing.space-3} 0"
    typography: "{typography.small}"
  tag-filter-active:
    textColor: "{colors.fg}"
  article-code:
    backgroundColor: "{colors.line-soft}"
    rounded: "{rounded.xs}"
    padding: ".1em .35em"
    typography: "{typography.code}"
  code-block:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.md}"
    padding: "{spacing.space-4} {spacing.space-5}"
  table-heading:
    textColor: "{colors.muted}"
    padding: "{spacing.space-3}"
    typography: "{typography.caption}"
---

# Design System: SandyKid

## Overview

**Creative North Star: "Lines plus one point" (黑白灰的线，加一个有颜色的点)**

The site uses **SKVL-1** (SandyKid Visual Language, generation 1). Gray lines and whitespace build every surface; color gathers into a single point on whatever matters most right now. One language serves the site and the author's other projects, and each project sets only two parameters: radius and accent. This site uses the `sandykid` preset: radius 35, accent `#3659b5` (the site's original blue), split-complementary secondaries.

**Source of truth.** The spec page and generator live in `playground/experiments/visual-language/` (`spec/index.html`, `kit/vl.js`, `kit/build.mjs`, `kit/presets.json`). `npm run skvl:sync` regenerates `src/skvl/` (`tokens.css`, `tokens.json`, `AI-RULES.md`, `icons/`, `glyphs/`, `spec.html`) and `public/skvl/` (spec script and fonts). **Never edit generated files by hand**: change the preset in the playground kit, re-sync and commit the output, because CI cannot reach the playground. The spec page is served at `/skvl/` and linked from the footer as “设计语言”.

**Key Characteristics:**
- **Lines plus one point.** Gray structure, one accent point on what matters most now.
- **One language, two knobs.** Radius and accent are the only per-project parameters; everything else is derived.
- **Shape before color.** State and hierarchy read from shape, line style and position first; the page still works without color.
- **Move only for change.** Motion expresses state changes, never decoration.
- Light and dark themes share one layout. Covers and icons are inlined so they follow the theme.

## Colors

The frontmatter records the generated tokens. In code every color is a `--vl-*` variable from `src/skvl/tokens.css`; `dark-*` keys are the dark-theme values of the same variables. Each color has a mark value (fills and points) and an `-ink` value (text and thin lines), adjusted so text keeps at least 4.5:1 contrast in both themes.

### Primary

- **Accent** (`accent`, text and lines use `accent-ink`): only points, thin lines and underlines. The wordmark dot, the "最新" mark on the newest post, active navigation and tag underlines, link underlines, hover borders, keyboard focus and the single point in each cover. Small labels and hover states (the "最新" label, tag hover, prose link hover) may use `accent-ink` as text color. Never a background, never body or heading text, at most about 5% of a screen.

### Secondary

- **Second / third**: derived from the accent by the split-complementary rule. Reserved for secondary states (waiting) and chart references; currently unused on the site.
- **Danger**: errors only. If an accent is within 40° of the danger hue, the kit switches danger to ink so failure never looks like the accent.

### Neutral

- **Bg / surface**: page ground and raised surfaces (project cards, cover grounds, code blocks). Pure gray, no hue: the kit's fixed grays carry a slight cyan bias that read as pale green, so `src/styles/neutrals.css` overrides the six neutral `--vl-*` values with chroma-free grays of the same OKLCH lightness (loaded after `tokens.css`). Delete that file once the kit's `GRAY` is neutral and re-synced. Dark values are tuned separately, not inverted.
- **Fg / muted**: primary text and lines; secondary text, dates and supporting lines.
- **Line / line-soft**: control borders and card frames; separators, table rules and cover frames.
- Selection uses the accent at 22% over the page.

**The One Point Rule.** A view has one accent focus, unless several items share the same state (for example two running loops).

## Typography

**Sans:** IBM Plex Sans for Latin and digits, self-hosted through `@fontsource` (latin, 400 and 500). Chinese uses the system: Noto Sans SC / Noto Sans CJK SC / Source Han Sans SC (the same typeface) when installed, then PingFang SC, then Microsoft YaHei. A self-hosted Chinese font was tried and rejected: the chunked build added 103 KB of render-blocking CSS (gzip) and the single-file build 1.1 MB per weight. No Google Fonts, which are unreliable in mainland China.

**Mono:** IBM Plex Mono for dates, counts in labels, footer, code and IDs.

Weights are 400 and 500 only. Chinese and Latin are separated by a space. Digits that align use tabular numerals.

### Hierarchy

- **Display** (40px): article titles; 28px on mobile.
- **Headline** (28px): archive and project page headings.
- **Section** (22px): homepage section headings and prose `h2`.
- **Title** (18px): card titles, project names and prose `h3`.
- **Body** (15px / 1.7): interface text and project descriptions.
- **Article** (18px / 1.9): article prose, the one exception to the UI scale; 16px at ≤600px.
- **Small** (13px): navigation, card descriptions, tables, section counts.
- **Caption** (12px sans): tags; table headings use it at weight 500.
- **Label** (12px mono): dates, filter label, footer, filter counts.
- **Code** (mono, .86em of the surrounding text): inline code and code blocks.

## Layout

- Content max width 1120px (`--vl-content-max`); article measure 680px (`--vl-prose-max`); gutters `clamp(16px, 4vw, 48px)`.
- Homepage: no introductory hero text, at most four articles then at most four projects, each section with a mono section number (`01`, `02`, as in the spec page), a total count and an arrow link to the full archive. Blog above projects, separated by a full-width soft rule.
- Article page: at 1200px and wider the whole article (head, cover, prose) sits in the middle column of a three-column grid and the table of contents floats (sticky) in the right column from the top of the article; narrower screens get a 44px button at the bottom right that opens the same contents as a popover.
- Article cards: four columns on the homepage, three on the archive, two up to 1000px, one up to 600px. Projects: two columns, one up to 680px.
- Header: 80px (64px with wrapping on mobile) with wordmark, navigation and theme button; the GitHub shortcut hides on mobile. Coarse pointers get 44px targets.
- Tables scroll horizontally inside labelled focusable regions; code blocks scroll; nothing forces the page wider than the viewport.
- Sizes use tokens wherever one exists. Component-specific dimensions set locally: header heights, project icon 40px, "最新" point 7px, 44px coarse targets, mobile prose 16px, table min widths.

## Elevation & Depth

No shadows for depth. Hierarchy comes from 1px borders, `bg` versus `surface`, and whitespace. The only `box-shadow` is the spread ring around the "最新" point, which draws a shape (the SKVL-1 "running" ring), not elevation. Borders, which the component tokens above leave out, are: covers and code blocks `line-soft`; project cards, tags and the theme button `line`; the project-page button `fg`. Hover turns the cover frame, tags and the project-page button `accent-ink`; active navigation and tag filters get a 1.5px `accent-ink` underline.

## Shapes

- Radius follows the knob (35): covers, code blocks and project cards `rounded.md`; tags and project-page buttons `rounded.pill`; theme button, inputs and article images `rounded.sm`; inline code `rounded.xs`; status points `rounded.dot`.
- Lines: borders 1px; icons, underlines and blockquote rules 1.5px; running nodes 1.75px. Solid lines mean something exists; dashed lines mean it has not happened yet.
- Original project icons keep their own shapes (40px, `rounded.sm`).
- **Covers:** generated by `design/cover-systems/skvl-covers.mjs` (rules in `design/cover-systems/prompts/geometric-line.md`). 1600×900, surface ground, 6-unit ink primary lines, muted supporting lines and exactly one accent point placed where it means something (the protected core, the step in progress, the present moment). Structural corners use radius × half the shorter side; circles and LEGO bricks keep fixed geometry. Colors are `var(--vl-*, light fallback)` so inlined covers follow the theme; social PNGs use the light values.

## Components

### Wordmark and navigation

`ᕕ( ᐛ )ᕗ` in muted color, then `SandyKid` with the accent dot. Navigation links are muted; the current page uses ink text and a 1.5px accent underline.

### Theme button

SKVL-1 `monitor` / `sun` / `moon` icons in a bordered 36px square (44px on coarse pointers). Cycles system → opposite of the OS → remaining theme; remembers `sk-theme`; follows live OS changes and syncs across tabs. Changes colors, never layout.

### Article card

Bordered 16:9 inline cover, mono date, title, two-line description (three on mobile) and pill tags linking to `/blog/?tag=…`. The newest post carries a "最新" mark: an accent point with an outer ring. Hover turns the cover border accent and underlines the title; covers never scale. The cover link is removed from the tab order; the title is the accessible link.

### Project card

Surface fill, 1px line border, original icon beside the name, description, mono category, an outlined pill "项目页" button when a website exists, and an accent-underlined GitHub link. Konbini keeps both links.

### Tag filter

A text tab row on a soft baseline: mono label, unboxed buttons, mono counts. The active tag uses ink text and a 1.5px accent underline. Choices and counts come from frontmatter; URL, reload and history behavior are preserved; a screen-reader status announces the count.

### Reading surface

Ink links with accent underlines, tonal inline code, bordered code blocks, line-ruled blockquotes, quiet table headers with a stronger bottom rule.

### Article contents (`PostToc.astro`)

Built from the post's `h2`/`h3` headings, shown when there are at least two. A mono head row (“目录” and the reading percentage), then the list: numbers already in the heading text (“2.1.”) move into a mono column. Each `h2` has an 8px mark on a vertical rail using the SKVL-1 state shapes: read sections ink solid, the current section accent solid with an outer ring (the one accent point; while reading an `h3` it stays on its `h2`), unread sections dashed hollow. The rail is solid muted where already read and dashed ahead. `h3` rows are indented, caption size, without marks. The current link gets ink text and `aria-current="location"`; a “回到顶部” link closes the panel. Links close the mobile popover; the list scrolls itself (never the page) to keep the current item visible.

### Icons and covers

`src/components/Icon.astro` inlines `src/skvl/icons/*.svg`; `src/components/Cover.astro` inlines local SVG covers and falls back to `<img>` for other images. Lines use `currentColor` and the accent point reads `--vl-accent`, so both follow the theme. Never reference SKVL-1 icons through `<img>`.

### Footer and favicon

Mono footer with “设计语言” (`/skvl/`), GitHub and RSS. The favicon is the SKVL-1 logo, a square outline with one accent point, with a dark-scheme variant.

### Motion

Durations are fixed by action type (`--vl-dur-state` 320ms for hover and color changes); the radius knob only sets the easing (`--vl-ease`, currently `cubic-bezier(0.37, 0.56, 0.28, 1)`). No hover scaling, parallax or decorative loops. `prefers-reduced-motion` zeroes all durations and disables smooth scrolling.

### Keyboard focus and skip link

Focus uses a 2px `accent-ink` outline with 3px offset. The skip link appears on focus and leads to the main content.

## Do's and Don'ts

### Do:
- **Do** use `--vl-*` tokens for every color and duration, and for sizes wherever a token exists.
- **Do** regenerate `src/skvl/` with `npm run skvl:sync` and covers with `design/cover-systems/skvl-covers.mjs` instead of editing their output.
- **Do** keep blog and projects stacked vertically, at most four of each on the homepage.
- **Do** give every cover exactly one accent point with a real meaning.
- **Do** keep keyboard focus visible, the skip link, and reduced-motion support.

### Don't:
- **Don't** use the accent for backgrounds, large areas, body or heading text.
- **Don't** add shadows for depth, gradients, emoji icons or decorative motion.
- **Don't** split the homepage into columns or add a personal introduction.
- **Don't** put project icons, logos or text inside covers.
- **Don't** add Google Fonts or reference SKVL-1 icons through `<img>`.
