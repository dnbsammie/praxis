# @praxis/ui

Shared Svelte 5 components and tokens for Praxis web and native apps.

## Usage

Import the stylesheet once, in the app layout:

```svelte
<script lang="ts">
  import '@praxis/ui/styles.css';
  import { Background, Footer, Header, Hero } from '@praxis/ui';
</script>
```

Then compose the landing page:

```svelte
<Background />
<Header />
<main id="main-content">
  <Hero />
</main>
<Footer />
```

## ITCSS

Styles live in `src/styles` and are imported in increasing specificity order:

| Layer        | Purpose                                               | Files                     |
| ------------ | ----------------------------------------------------- | ------------------------- |
| `settings`   | Design tokens: palette, themes, typography, spacing   | `styles/settings/*.css`   |
| `tools`      | Registered custom properties and low-level helpers    | `styles/tools/*.css`      |
| `generic`    | Reset and global low-specificity rules                | `styles/generic/*.css`    |
| `elements`   | Bare HTML elements                                    | `styles/elements/*.css`   |
| `objects`    | Layout patterns: containers, sections, panels, stacks | `styles/objects/*.css`    |
| `components` | Named UI components (`c-` prefix)                     | `styles/components/*.css` |
| `utilities`  | Single-purpose helpers (`u-` prefix)                  | `styles/utilities/*.css`  |

Every layer uses native CSS cascade layers, so component and utility rules win over
element and object rules without `!important`.

## Conventions

- `o-` = layout object, `c-` = component, `u-` = utility.
- Components keep markup and behavior; visual rules belong in the ITCSS files.
- Use semantic theme tokens (`--background`, `--text-primary`, `--accent`, …) in
  shared components so themes can change without touching component CSS.
- The default theme is dark. Set `data-theme="default"` and
  `data-mode="dark"`/`"light"` on `<html>` to select a mode.
- Fonts are bundled through `@fontsource-variable` so the desktop app works offline.

## Exports

```ts
import {
  Background,
  Button,
  Footer,
  Header,
  Hero,
  favicon,
  footerParallax,
  scrollSystem
} from '@praxis/ui';
```
