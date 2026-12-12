---
name: forge-button
description: Use when adding, styling or changing a button in an app that uses Forge UI - submit and action buttons, destructive actions, buttons with an icon beside the label, disabled or pending buttons, button variants and sizes, or button hover and press animations.
---

# Button

Triggers an action. Built on Base UI's `Button`, so it renders a native `<button type="button">` with full keyboard support.

## When to use it

- Use it for actions: submitting a form, opening a dialog, saving, deleting.
- Use `ButtonLink` instead when the click navigates to another page or URL (see the `forge-button-link` skill). Don't render a Button as a link: `render={<a />}` is announced as a button.

## Tier

Simple: one element, no parts. `<Button>Save</Button>`.

## API

<!-- forge:api:start Button -->
<!-- Generated from the component types by `pnpm nx run forge-ui-skills:generate-api`. Do not edit. -->
<!-- prettier-ignore-start -->

### `Button`

Triggers an action. Built on Base UI's `Button`, so it keeps native button
semantics and keyboard behaviour, and can stay focusable while disabled.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `animation` | `"none" \| "press" \| "lift" \| "shine"` | `none` | Opt-in motion: `press` scales down while pressed, `lift` raises the button on hover, `shine` sweeps a highlight across it on hover. Reduced to no motion under `prefers-reduced-motion`. |
| `className` | `string \| ((state: ButtonState) => string)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `endIcon` | `ReactNode` |  | Icon after the label, such as `<NextIcon />`. Button sets the spacing and tightens the padding on that side. The icon is decorative: the label names the button. |
| `focusableWhenDisabled` | `boolean` | `false` | Whether the button should be focusable when disabled. |
| `nativeButton` | `boolean` | `true` | Whether the component renders a native `<button>` element when replacing it via the `render` prop. Set to `false` if the rendered element is not a button (for example, `<div>`). |
| `render` | `ReactElement<unknown, string \| JSXElementConstructor<any>> \| ComponentRenderFn<HTMLProps, ButtonState>` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |
| `size` | `"sm" \| "md" \| "lg"` | `md` | Height, padding and font size. |
| `startIcon` | `ReactNode` |  | Icon before the label, such as `<AddIcon />`. Button sets the spacing and tightens the padding on that side. The icon is decorative: the label names the button. |
| `style` | `CSSProperties \| ((state: ButtonState) => CSSProperties)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `variant` | `"primary" \| "secondary" \| "outline" \| "ghost" \| "destructive"` | `primary` | Visual style. Use `primary` for the main action of a view, and `destructive` only for actions that delete or cannot be undone. |

<!-- prettier-ignore-end -->
<!-- forge:api:end -->

Also exported: the types `ButtonProps`, `ButtonState`, `ButtonVariant`, `ButtonSize` and `ButtonAnimation`.

## Usage

```tsx
import { Button } from '@victorolorunfemi/forge-ui/react';
// or, for the smallest import: '@victorolorunfemi/forge-ui/react/button'

<Button onClick={save}>Save</Button>;
```

Variants and sizes:

```tsx
<Button variant="secondary">Cancel</Button>
<Button variant="outline" size="sm">Filter</Button>
<Button variant="ghost">More</Button>
<Button variant="destructive">Delete project</Button>
```

A form submit button that stays focusable while the request is pending:

```tsx
<Button type="submit" disabled={pending} focusableWhenDisabled>
  {pending ? 'Saving…' : 'Save'}
</Button>
```

Icons go in `startIcon` or `endIcon`, never in `children`. Button spaces them and tightens the padding on that side:

```tsx
import { AddIcon, NextIcon } from '@victorolorunfemi/forge-ui/icons';

<Button variant="outline" startIcon={<AddIcon />}>New project</Button>
<Button endIcon={<NextIcon />}>Continue</Button>
```

For a button with only an icon, use `ButtonIcon` (see the `forge-button-icon` skill), not a Button with an icon and no label.

## Composition

- Pass icons through `startIcon` and `endIcon`. Use Forge icons from `@victorolorunfemi/forge-ui/icons`; they are `1em`, inherit the text colour and are decorative by default. Button sets `data-start-icon` / `data-end-icon` when one is present.
- To render a non-`<button>` element, pass it to `render` and set `nativeButton={false}`; Base UI then adds `role="button"`, `tabIndex` and keyboard handling: `<Button nativeButton={false} render={<span />}>Save</Button>`.
- Style by state with `data-disabled`, by variant with `data-variant`, or with a `className` function: `className={(state) => (state.disabled ? 'is-off' : '')}`.

## Accessibility

- Handled: native button semantics, Enter and Space activation, focus ring on keyboard focus, `aria-disabled` with `focusableWhenDisabled`.
- The consumer provides: a visible label, and `aria-hidden="true"` on icons that don't come from Forge (Forge icons are hidden by default). An icon-only button is `ButtonIcon`, which requires a label.
- `disabled` removes the button from the tab order. Use `focusableWhenDisabled` when a focused button becomes disabled (a pending submit), so keyboard focus isn't lost.

## Animations

`animation` is opt-in: `press` scales the button down while pressed, `lift` raises it with a shadow on hover, and `shine` sweeps a highlight across it on hover. Under `prefers-reduced-motion: reduce` the movement is removed and only colour and shadow change.

Without any animation, every button still responds the moment it's pressed: the fill darkens or lightens at once, so a tap on a touch screen shows feedback before release. Hover feedback (and `lift` and `shine`) applies only on devices that can hover, so it never sticks after a tap.

## Tokens used

- `--forge-primary`, `--forge-secondary`, `--forge-destructive`, `--forge-accent` and their `-foreground` pairs: fills and text per variant
- `--forge-border`: the outline variant's border
- `--forge-button-height-{sm,md,lg}`, `--forge-button-padding-{sm,md,lg}`, `--forge-button-gap`, `--forge-button-font-weight`: size and spacing (padding and gap are steps of `--forge-space-*`)
- `--forge-button-icon-inset`: how much less padding the side with `startIcon` or `endIcon` gets
- `--forge-button-hover-mix`: how much hover lightens or darkens the fill; pressing moves it half as far again
- `--forge-button-press-scale`, `--forge-button-lift-offset`, `--forge-button-shine-strength`: animation strength
- `--forge-radius`, `--forge-ring`, `--forge-ring-width`, `--forge-ring-offset`, `--forge-opacity-disabled`

## Do and don't

- Do use one `primary` Button per view, for its main action.
- Do keep labels short verbs: "Save", "Delete project". The label stays on one line and the height is fixed, so a long label (often a translation) widens the button rather than wrapping; give it room in the layout, or for a wrapping label pass a `className` that sets `white-space: normal` and `block-size: auto`.
- Don't use `destructive` for actions that can be undone.
- Don't put icons in `children`; use `startIcon` and `endIcon`, so the spacing and padding are right.
- Don't wrap Button in another element to restyle it; pass `className` or override the `--forge-button-*` tokens.
