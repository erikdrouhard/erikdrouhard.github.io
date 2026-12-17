# Theme references

What the Graphical import installed in this site. The source of truth is the active theme in `graphical/project.json` (`graphical`, shown as "Erik Drouhard"), its document `graphical/themes/graphical.json`, the role map `graphical/role-map.json` and the generated variables in `graphical/generated/theme.css`. Edit the theme through the editor or graphical-adopt, then regenerate with `npx graphical-install --theme graphical`.

## Loading and modes

- `graphical/generated/theme.css` loads in `src/layouts/BaseLayout.astro`, before `src/styles/tokens.css`. Production loads it too.
- Modes follow the site's `data-theme` attribute on `<html>`: `:root` holds light, `[data-theme="dark"]` holds dark. The site defaults to dark on a first visit.
- The site has no Tailwind, so no Graphical classes are installed. Styles read CSS variables.

## Converted tokens

The app tokens in `src/styles/tokens.css` that now alias Graphical's:

| App token | Graphical variable | Light | Dark |
| --- | --- | --- | --- |
| `--page-site` | `--neutral-1` | `#ffffff` | `#0b0b0b` |
| `--text` | `--neutral-10` | `#000000` | `#ffffff` |
| `--primary` | `--color-1` | `#346845` | `#abc6b2` |
| `--font-primary` | `--font-body` | Newsreader Variable | same |
| `--font-mono` | `--font-data` | JetBrains Mono Variable | same |
| `--space-1` | `--space-xs` | 12px | same |
| `--space-2`, `--space-3` | `--space-s` | 18px | same |
| `--space-4` | `--space-l` | 36px | same |
| `--space-5` | `--space-xl` | 48px | same |
| `--space-6` | `--space-xxl` | 72px | same |
| `--space-7` | `calc(var(--space-xxl) * 1.5)` | 108px | same |
| `--border-width` | `--border-s` | 1px | same |
| `--duration` | `--motion-duration` | 150ms | same |
| `--duration-slow` | `--motion-large-duration` | 450ms | same |

The display font role (`--font-display`) is also Newsreader Variable. Each font role has weights 400, 500 and 700.

## Kept as authored

These stay in `tokens.css` with their own values, listed under `fixed` in the role map:

- `--page-dark` and `--text-dark`: dark grounds used inside light pages by the case-study panels.
- The derived recipes `--text-muted`, `--line`, `--surface`, `--primary-hover`, `--accent` and `--accent-soft`. They are declared on every element so they re-mix inside dark panels and case-study subtrees. They follow `--page`, `--text` and `--primary`, so theme edits to Neutral 1, Neutral 10 and Color 1 reach them.
- The case-study accent system (`--accent-*`, `--hue-*`, `--tone-*`) and the card-stack pigments.
- Typography: the `font` shorthand tokens (`--display-*`, `--body`, `--body-small`, `--type-*`) and `--track-caps`. Graphical cannot convert the `font` shorthand, so the editor's type scale does not reach the site's text yet.
- The reduced-motion block keeps `--duration: 0ms` and `--duration-slow: 0ms`.
- `--focus-width`, `--focus-offset`, opacities, layers, widths and the breakpoint.

## Appearance

The navigation region is `.site-nav`, blended with the page. No cards or groups are mapped.

## Components

The site has no Graphical component library. Shared components live in `src/components/` and style through `src/styles/theme.css` and the case-study stylesheets.
