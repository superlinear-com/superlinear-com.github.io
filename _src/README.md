# Site source

    node _src/build.mjs

Pages live in `pages/` as Markdown with front matter. The build writes HTML into the
repository root, which GitHub Pages serves (Jekyll skips this `_src` folder).

- `[[slug]]` or `[[slug|text]]` links to another page by file name; unknown slugs fail the build.
- `[text](url)`, `**bold**`, `*italic*`, `- lists`, `## headings`, fenced code blocks; raw HTML passes through.
- `{{children}}` lists a section's pages; `{{contents}}` lists the whole site; `{{figure}}` places an optional diagram inline.
- Front matter: `title`, `description` (also the link tooltip), `dek`, `date`, `order`,
  `name` (default link text), `crumb`, `figure` (optional), `hidden`, `out`.
- Figures: `curve [k]`, `bars [asc n]`, `dots [failing]`, `timeline`, `stack a,b,model,c`,
  `modules`, `loop [n]`, `tokens [window]`, `chunks`, `scatter`, `branch a,b,c`, `cross`,
  `venn apart|overlap a, b`, `dialogue`, `lines`, `envelope`, `type`, `glyph`, `wave`, `none`.
