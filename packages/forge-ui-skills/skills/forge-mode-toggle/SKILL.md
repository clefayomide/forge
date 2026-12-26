---
name: forge-mode-toggle
description: Use when adding a light, dark and system theme switcher or a dark mode toggle to an app that uses Forge UI - a theme picker in a header, settings page or footer, translating its labels, its size, or animating the theme change (a spinning icon, a sliding selection or a circle that reveals the new theme).
---

# ModeToggle

Three icon buttons to choose the light, system or dark theme, built on Base UI's `ToggleGroup` and `Toggle`. It reads and sets the theme through `useTheme()`, so the app must be wrapped in `ThemeProvider` (see the `forge-theme-provider` skill).

## When to use it

- Use it wherever users change the theme: a header, a settings page, a footer.
- For a single dark-mode on/off button, build a `ButtonIcon` with `useTheme()` instead (the `forge-theme-provider` skill has an example).

## Tier

Simple: `<ModeToggle />` renders the whole group, with no parts to compose.

## API

<!-- forge:api:start ModeToggle -->
<!-- Generated from the component types by `pnpm nx run forge-ui-skills:generate-api`. Do not edit. -->
<!-- prettier-ignore-start -->

### `ModeToggle`

Three buttons to choose the light, system or dark theme. Built on Base UI's
`ToggleGroup` and `Toggle`, and reads and sets the theme through `useTheme`,
so it must be inside a `ThemeProvider`. No button is pressed until the
theme is known (during server rendering and hydration).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `animation` | `"none" \| "spin" \| "fade" \| "circle-reveal" \| "slide"` | `none` | Opt-in motion: `spin` turns the icon of the theme just chosen; `fade` cross-fades the page into the new theme; `circle-reveal` reveals the new theme in a circle growing from the button; `slide` moves the pressed fill from button to button. `fade` and `circle-reveal` need view transitions (elsewhere the theme switches at once). Under `prefers-reduced-motion`, `spin` stops, `circle-reveal` becomes a fade, and `slide` fades the fill in place. |
| `className` | `string \| ((state: ToggleGroupState) => string)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `disabled` | `boolean` | `false` | Whether the toggle group should ignore user interaction. |
| `labels` | `Partial<ModeToggleLabels>` |  | Accessible names, to translate the English defaults ("Theme", "Light", "System", "Dark"). Any you leave out keep their default. |
| `loopFocus` | `boolean` | `true` | Whether to loop keyboard focus back to the first item when the end of the list is reached while using the arrow keys. |
| `orientation` | `"horizontal" \| "vertical"` | `'horizontal'` |  |
| `render` | `ReactElement<unknown, string \| JSXElementConstructor<any>> \| ComponentRenderFn<HTMLProps, ToggleGroupState>` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |
| `size` | `"sm" \| "md"` | `md` | Height of the group and size of each button. |
| `style` | `CSSProperties \| ((state: ToggleGroupState) => CSSProperties)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |

<!-- prettier-ignore-end -->
<!-- forge:api:end -->

Also exported from `/react`: the types `ModeToggleProps`, `ModeToggleSize`, `ModeToggleAnimation`, `ModeToggleLabels` and `ModeToggleState`.

## Usage

```tsx
import { ModeToggle } from '@victorolorunfemi/forge-ui/react';

<ModeToggle />;
```

Smaller, translated, and with the new theme growing from the button:

```tsx
<ModeToggle
  size="sm"
  animation="circle-reveal"
  labels={{ group: 'Thème', light: 'Clair', system: 'Système', dark: 'Sombre' }}
/>
```

## Behaviour

- The current theme's button is pressed. Pressing it again keeps it chosen, so one theme is always selected.
- No button is pressed during server rendering and hydration, because the saved theme isn't known yet; the right one is pressed once hydration finishes. The buttons work during that moment.
- `system` follows the operating system and keeps following it when it changes.
- `spin` turns the icon of the theme just chosen (not on page load). `fade` and `circle-reveal` use the browser's View Transitions API: `fade` cross-fades the page into the new theme, and `circle-reveal` grows it in a circle from the button. Where view transitions are missing, the theme switches at once.
- `slide` moves the pressed fill (a thumb behind the buttons) to the button you choose, and turns around smoothly if you choose again mid-slide. It follows the writing direction and `orientation`, appears once the theme is known (not during server rendering), and in forced colours gives way to the pressed button's system highlight.
- Under `prefers-reduced-motion`, `spin` stops, `circle-reveal` becomes the `fade`, so the brightness still changes gently rather than in one jump, and `slide`'s fill fades in on the chosen button instead of moving.

## Composition

- Put it inside `ThemeProvider`; outside one it throws.
- `className` (a string or a function of the state) styles the group; `render` changes its element. Each button has the class `forge-mode-toggle-item` and Base UI's `data-pressed`; the group has `data-value` with the current theme once it's known. With `slide`, the thumb is the group's `::before`; its `transition` is `!important` (so a theme change can't stop it), so an override of it needs `!important` too.
- In a toolbar, place it with `Flex` like any other control.

## Accessibility

- The group is named "Theme" and each button "Light", "System" or "Dark", with `aria-pressed` showing the current one. Translate them with `labels`, or name the group with `aria-label` or `aria-labelledby`.
- Tab reaches the group; the arrow keys move between buttons; Enter or Space chooses.
- The icons are decorative; the buttons' names describe them.
- Under `prefers-contrast: more` the pressed button also gets an edge; in forced colours (Windows high contrast) it takes the system highlight, so the choice stays visible.

## Tokens used

- `--forge-mode-toggle-height-sm`, `--forge-mode-toggle-height-md`: group height (buttons are square inside it)
- `--forge-mode-toggle-padding`, `--forge-mode-toggle-gap`: space around and between the buttons
- `--forge-mode-toggle-spin-angle`: how far `spin` turns the icon
- `--forge-mode-toggle-reveal-duration`: how long `circle-reveal` takes
- `--forge-border`, `--forge-background`, `--forge-accent` (pressed, and `slide`'s thumb), `--forge-muted-foreground` (not pressed), `--forge-ring`

## Do and don't

- Do pass `labels` in apps that aren't in English.
- Do keep one ModeToggle per view; several stay in sync, but one is clearer.
- Don't add text next to each icon; each button's name is announced.
- Don't set the theme with your own buttons beside it; use `useTheme()` if you need another control.
