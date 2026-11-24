# Website conventions

## Project icons and article covers

- When adding a project, first check its repository and official website for an original icon. Save it under `public/icons/`, set `icon` in `src/data/projects.ts`, and show it beside the project name. If no original icon is available, omit `icon` and use a text-only card. Adding a project does not require generating a cover, thumbnail, or logo.
- For article covers, **default to the geometric line style** in `design/cover-systems/prompts/geometric-line.md`. Do not reopen the style choice unless the user asks for another style.
- The paper-relief alternative is retained in `design/cover-systems/prompts/paper-relief.md`; use it only when requested.
- Read the actual article before choosing a visual metaphor. Use exact proportions and symmetry; every cover must express its subject.
- Save line covers as self-contained SVG in `public/covers/`, using the 1600×900 canvas, 6-unit stroke, restrained two-color palette, and symmetry rules in the prompt. Prefer authored SVG geometry for precise linework. Use imagegen for paper illustrations and other requested raster art.
- Add article cover metadata to `design/cover-systems/cover-manifest.json` and set `cover.src` and `cover.alt` in the post frontmatter.

## Website

- Preserve the brand emoticon `ᕕ( ᐛ )ᕗ` beside SandyKid in the header; the site title is `ᕕ( ᐛ )ᕗ SK`.

- Homepage has no introductory hero text; show at most four articles and four projects, with links to the full archives.
- Keep the illustrated blog section above the project cards on the homepage.
- Preserve the shared light/dark layout, default to the system theme, remember manual choice and support returning to system preference through the single icon button.
- No personal introduction or personal/professional browsing modes. Existing article URLs retain their paths for compatibility; new posts can go directly in `src/content/blog/`.
- Preserve article bodies and dates unless specifically asked to edit them.
- Article tags power the archive filter and link to `/blog/?tag=...`; derive choices/counts from frontmatter and preserve URL, reload and browser-history behavior.
- Keep Konbini's project-page link in addition to its GitHub repository.
- Before delivery run `npm run build` and inspect desktop/mobile, both themes, an article and the archive. Do not publish or push solely as a side effect of a local redesign.
