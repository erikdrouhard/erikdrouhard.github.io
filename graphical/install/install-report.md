# Graphical install

Rewrote 10 source files and wrote the project files in `graphical`.

## Use sites

| Family         | Rewritten | Removed | Skipped | Tokens | Kept | Preserved |
| -------------- | --------: | ------: | ------: | -----: | ---: | --------: |
| color          |         0 |       0 |       0 |    180 |    6 |       167 |
| font-family    |         0 |       0 |      36 |      0 |    0 |        10 |
| letter-spacing |         0 |       0 |       0 |      0 |    8 |         0 |
| radius         |         3 |       0 |       0 |      0 |    0 |         3 |
| spacing        |        99 |       0 |       0 |    211 |    0 |        92 |
| token          |        33 |       0 |       0 |      0 |    0 |         0 |

Removed: line heights and tracking a text style carries instead. Tokens: uses of the app’s own tokens, such as `bg-background`, which follow the token once it aliases a Graphical one, and classes that already have Graphical’s name, such as `font-medium`. Kept: values the conversion keeps as authored. Preserved: values the analysis preserved, such as content colors, artwork, state recipes and dynamic values.

## Units

| Family         | Values | Units | Multiples | Kept |
| -------------- | -----: | ----: | --------: | ---: |
| Colors         |      3 |     3 |         0 |    0 |
| Letter spacing |      1 |     0 |         0 |    1 |
| Spacing        |      7 |     5 |         1 |    0 |
| Borders        |      1 |     1 |         0 |    0 |

## Font classes

- `font-primary` → `font-body`
- `font-mono` → `font-data`

## Skipped sites

### unsupported-value (36)

The value isn’t a literal install can rewrite.

- `src/styles/prototype-card-stack.css:10` `.stack-prototype .stack-tabs button {font:var(--type-meta)}` (font-family; Unsupported font shorthand; use explicit font-family, font-size, font-weight and line-height declarations.)
- `src/styles/theme.css:17` `body {font:var(--type-body)}` (font-family; Unsupported font shorthand; use explicit font-family, font-size, font-weight and line-height declarations.)
- `src/styles/theme.css:64` `.type-support {font:var(--type-support)}` (font-family; Unsupported font shorthand; use explicit font-family, font-size, font-weight and line-height declarations.)
- `src/styles/theme.css:65` `.type-label {font:var(--type-label)}` (font-family; Unsupported font shorthand; use explicit font-family, font-size, font-weight and line-height declarations.)
- `src/styles/theme.css:66` `.type-body {font:var(--type-body)}` (font-family; Unsupported font shorthand; use explicit font-family, font-size, font-weight and line-height declarations.)
- `src/styles/theme.css:67` `.type-body-small {font:var(--type-body-small)}` (font-family; Unsupported font shorthand; use explicit font-family, font-size, font-weight and line-height declarations.)
- `src/styles/theme.css:69` `.type-meta {font:var(--type-meta)}` (font-family; Unsupported font shorthand; use explicit font-family, font-size, font-weight and line-height declarations.)
- `src/styles/theme.css:144` `kbd {font:var(--type-meta)}` (font-family; Unsupported font shorthand; use explicit font-family, font-size, font-weight and line-height declarations.)
- `src/styles/theme.css:462` `.case-meta dt {font:var(--type-meta)}` (font-family; Unsupported font shorthand; use explicit font-family, font-size, font-weight and line-height declarations.)
- `src/styles/theme.css:470` `.case-meta dd {font:var(--type-body)}` (font-family; Unsupported font shorthand; use explicit font-family, font-size, font-weight and line-height declarations.)
- `src/styles/theme.css:477` `.prose {font:var(--type-body)}` (font-family; Unsupported font shorthand; use explicit font-family, font-size, font-weight and line-height declarations.)
- `src/styles/theme.css:486` `.prose h3 {font:var(--type-support)}` (font-family; Unsupported font shorthand; use explicit font-family, font-size, font-weight and line-height declarations.)
- `src/styles/theme.css:520` `.prose blockquote {font:var(--type-body)}` (font-family; Unsupported font shorthand; use explicit font-family, font-size, font-weight and line-height declarations.)
- `src/styles/theme.css:524` `.prose code {font:var(--type-meta)}` (font-family; Unsupported font shorthand; use explicit font-family, font-size, font-weight and line-height declarations.)
- `src/styles/theme.css:540` `.prose pre code {font:var(--type-meta)}` (font-family; Unsupported font shorthand; use explicit font-family, font-size, font-weight and line-height declarations.)
- `src/styles/theme.css:558` `.figure figcaption {font:var(--type-meta)}` (font-family; Unsupported font shorthand; use explicit font-family, font-size, font-weight and line-height declarations.)
- `src/styles/theme.css:587` `.metric .cap {font:var(--type-meta)}` (font-family; Unsupported font shorthand; use explicit font-family, font-size, font-weight and line-height declarations.)
- `src/styles/theme.css:605` `.case-nav .dir {font:var(--type-meta)}` (font-family; Unsupported font shorthand; use explicit font-family, font-size, font-weight and line-height declarations.)
- `src/styles/work/condition-stack-demo.css:22` `condition-stack-demo {font:var(--type-body-small)}` (font-family; Unsupported font shorthand; use explicit font-family, font-size, font-weight and line-height declarations.)
- `src/styles/work/condition-stack-demo.css:49` `.condition-demo__title strong {font:var(--type-support)}` (font-family; Unsupported font shorthand; use explicit font-family, font-size, font-weight and line-height declarations.)
- `src/styles/work/condition-stack-demo.css:55` `.condition-demo__title span,.condition-demo__legend {font:var(--type-body-small)}` (font-family; Unsupported font shorthand; use explicit font-family, font-size, font-weight and line-height declarations.)
- `src/styles/work/condition-stack-demo.css:137` `.condition-demo__invitation span {font:var(--type-body)}` (font-family; Unsupported font shorthand; use explicit font-family, font-size, font-weight and line-height declarations.)
- `src/styles/work/condition-stack-demo.css:142` `.condition-demo__invitation .condition-demo__invitation-kicker {font:var(--type-meta)}` (font-family; Unsupported font shorthand; use explicit font-family, font-size, font-weight and line-height declarations.)
- `src/styles/work/condition-stack-demo.css:176` `.condition-demo__legend i,.cs-action__icon {font:var(--type-meta)}` (font-family; Unsupported font shorthand; use explicit font-family, font-size, font-weight and line-height declarations.)
- `src/styles/work/condition-stack-demo.css:243` `.cs-grip {font:var(--type-support)}` (font-family; Unsupported font shorthand; use explicit font-family, font-size, font-weight and line-height declarations.)
- …and 11 more in install-report.json.

## Text style overrides

None. Every text element’s size, line height and tracking come from its text style.

## Spacing multiples

Spacing past the largest step is written as a multiple of it. Name the large ones in a few places for what they are, such as `--page-gutter` or `--toolbar-clearance`: a custom property in a CSS rule beside the layout, with its responsive values, that the layout reads through `var(--page-gutter)`. A multiple used widely is ordinary spacing the scale doesn’t reach: raise it rather than naming it. Steps such as `gap-m` and `px-l` stay as classes.

| Multiple  | Value | Uses | Files | Most used as                                  |
| --------- | ----: | ---: | ----: | --------------------------------------------- |
| XXL × 1.5 | 108px |    1 |     1 | `--space-7: calc(var(--space-xxl) * 1.5)` (1) |

## Kept values

- `0.08em` (letter-spacing): range

## Left to the agent

- Load `graphical/generated/theme.css` before the app’s styles. Install rewrote the token definitions written in CSS as aliases. Semantic names such as `bg-background` stay as aliases.
- Resolve the skipped sites, install the theme’s fonts and mount the editor.
- Check the running app. This report and `graphical-install --check` read source, so they show the conversion is complete, not that the app runs. Load the home page and one other page with the dev server: each renders with the editor mounted, and the browser console and the framework’s error overlay show no errors. A page can answer HTTP 200 while a client error stops the editor from loading.
