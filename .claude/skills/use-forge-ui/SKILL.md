---
name: use-forge-ui
description: Use when installing or setting up Forge UI (@victorolorunfemi/forge-ui), loading its styles, configuring dark mode or CSS layer order, importing Forge components, icons or utilities, adding an icon to the UI, overriding Forge styles or tokens, or writing tests for code that renders Forge components.
---

# Using Forge UI

Forge UI is a lightweight React design system built on Base UI. Styles are plain CSS in one cascade layer (`forge`), so it needs no Tailwind, no CSS-in-JS and no build plugin.

Each component has its own skill, named `forge-<component>` (for example `forge-button`). Read it before using or changing that component. The installed `forge-*` skills show which components exist in the installed version.

## Install

```sh
pnpm add @victorolorunfemi/forge-ui
```

Forge UI is ESM-only. React and Base UI (`@base-ui/react`) are peer dependencies; pnpm and npm 7+ install them automatically.

## Load the styles once

Import `styles.css` once, at the root of the app (for example the root layout or `main.tsx`):

```ts
import '@victorolorunfemi/forge-ui/styles.css';
```

Declare the layer order before any other CSS, so app styles always win:

```css
/* Plain CSS */
@layer forge;

/* Tailwind v4: put this before @import 'tailwindcss' */
@layer theme, base, forge, components, utilities;
```

CSS outside any layer beats CSS inside a layer, so a `className` or an app rule overrides Forge without `!important`. Never use `!important` to override Forge.

## Imports

| Path                                      | Contents                                                         |
| ----------------------------------------- | ---------------------------------------------------------------- |
| `@victorolorunfemi/forge-ui/react`        | Components and hooks (client modules, marked `'use client'`)     |
| `@victorolorunfemi/forge-ui/icons`        | Icons such as `AddIcon` and `CloseIcon`, safe in server code     |
| `@victorolorunfemi/forge-ui/utils`        | Pure utilities such as `cn`, safe in server code                 |
| `@victorolorunfemi/forge-ui/theme-script` | `getThemeScript`, the no-flash theme script, safe in server code |
| `@victorolorunfemi/forge-ui/styles.css`   | Tokens and every component's styles                              |

Import components from `/react`; unused components are tree-shaken. Per-component subpaths (`/react/<component>`) are listed in each component's skill.

`cn` joins class names and skips falsy values. It does not merge conflicting classes, because layer order already makes the consumer's class win:

```tsx
import { cn } from '@victorolorunfemi/forge-ui/utils';

<div className={cn('toolbar', isActive && 'toolbar-active', className)} />;
```

## Icons

Import icons from `/icons` rather than writing your own `<svg>`: `import { AddIcon, CloseIcon } from '@victorolorunfemi/forge-ui/icons'`. Each icon is `1em` square and uses `currentColor`, so it follows the surrounding font size and text colour; pass `width`/`height` or a `className` to change that. Icons are decorative (`aria-hidden`) unless you give one `aria-label`, which you only need when the icon alone carries meaning, not inside a labelled button. The Icons page in Storybook lists every icon. Icons are named by purpose (`CloseIcon`, not `XIcon`).

If Forge has no icon for something, make one with `createIcon` so it matches Forge's icons, instead of writing an `<svg>`:

```tsx
import { createIcon } from '@victorolorunfemi/forge-ui/icons';

// Path data on a 16×16 grid, drawn as 1.5px round strokes.
export const CalendarIcon = createIcon(
  'Calendar',
  'M2.5 4.5h11v9h-11zM2.5 7.5h11M5.5 2.5v3M10.5 2.5v3',
);
```

## Simple and compound components

- **Simple** components are one element with no parts: `<Button>Save</Button>`. Don't wrap them or look for a `.Root`.
- **Compound** components use Base UI's namespaced parts, with styles already applied:

  ```tsx
  <Dialog.Root>
    <Dialog.Trigger>Open</Dialog.Trigger>
    <Dialog.Popup>
      <Dialog.Title>Title</Dialog.Title>
    </Dialog.Popup>
  </Dialog.Root>
  ```

- To render a component as another element, pass that element to the `render` prop: `<Text render={<span />}>Inline note</Text>`. Never use `asChild` or a wrapper element.
- State is exposed as `data-*` attributes (`data-disabled`, `data-open`). Style states with those attributes, not extra classes.
- `className` also accepts a function of the component state: `className={(state) => (state.disabled ? 'muted' : '')}`.

## Dark mode

Every colour token is redefined under the `dark` class, so components follow it automatically. Check every UI change in both modes.

- To let users choose light, dark or system, wrap the app in `ThemeProvider` and read or change the theme with `useTheme()`, or drop in `ModeToggle` for a ready-made light, system and dark switcher. In a server-rendered app, also render `getThemeScript()` (from `/theme-script`) first in `<head>` and add `suppressHydrationWarning` to `<html>`. The `forge-theme-provider` skill has the setup.
- For a fixed mode, add the `dark` class to `<html>` yourself (or to any element whose subtree should be dark).

## Tokens and overrides

- Use Forge tokens in app CSS instead of raw values: `color: var(--forge-muted-foreground);`.
- Space with the spacing scale, `--forge-space-1` (0.25rem) to `--forge-space-8` (2rem) in 0.25rem steps: `gap: var(--forge-space-3);`, not `gap: 12px;`. The Spacing page in Storybook shows every step.
- Change a token for the whole app from unlayered CSS: `:root { --forge-radius: 0.25rem; }`. Mode-dependent tokens (colours, shadows) must be overridden in both `:root` and `.dark`.
- Override one instance with `className`; override every instance with a rule on its `forge-<component>` class.
- Under `prefers-contrast: more`, Forge raises `--forge-border` (to the input border's 3:1) and `--forge-muted-foreground` (to 7:1). Override those inside your own `@media (prefers-contrast: more)` block, in both `:root` and `.dark`.
- In forced colours (Windows high contrast) the browser replaces every colour, so a state your own CSS shows only by colour needs another cue there: a thicker or solid border (`--forge-border-width-strong`), or a system colour such as `Highlight` with `forced-color-adjust: none`.

## Fast tests

- Import components from their module or subpath in tests, not through a large barrel, so each test file loads only what it renders.
- Disable CSS processing in Vitest (`test: { css: false }`). Forge's behaviour doesn't depend on CSS being loaded.
- Prefer `happy-dom` as the environment and switch a single file to `jsdom` only if it needs it.
- Jest needs an ESM transform for Forge (it ships no CommonJS build); Vitest works without configuration.

## Don't

- Don't copy Forge component markup into the app; use the component.
- Don't use raw colours, sizes or durations next to Forge components; use tokens.
- Don't wrap Forge components to restyle them; pass `className` or override tokens.
