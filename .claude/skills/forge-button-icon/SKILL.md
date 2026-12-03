---
name: forge-button-icon
description: Use when adding, styling or changing a button that shows only an icon in an app that uses Forge UI - close, menu, search or more-actions buttons, toolbar buttons, or square icon buttons and their labels.
---

# ButtonIcon

A square button that shows only an icon. It is a Forge `Button` (Base UI's `Button` underneath), with the same variants, sizes and animations.

## When to use it

- Use it for compact, familiar actions in toolbars, headers and dialogs: close, menu, search, more actions.
- Use `Button` with `startIcon` and a label instead when the icon alone isn't instantly clear, or when there is room for text.
- Use `ButtonLink` or a text link instead when the click navigates to another page.

## Tier

Simple: one element, no parts. `<ButtonIcon aria-label="Close"><CloseIcon /></ButtonIcon>`.

## API

<!-- forge:api:start ButtonIcon -->
<!-- Generated from the component types by `pnpm nx run forge-ui-skills:generate-api`. Do not edit. -->
<!-- prettier-ignore-start -->

### `ButtonIcon`

A square button that shows only an icon, such as a close or menu button.
It is a Button with the same variants, sizes and animations, and it
requires an accessible name (`aria-label` or `aria-labelledby`).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `animation` | `"none" \| "press" \| "lift" \| "shine"` | `'none'` | Opt-in motion: `press` scales down while pressed, `lift` raises the button on hover, `shine` sweeps a highlight across it on hover. Reduced to no motion under `prefers-reduced-motion`. |
| `aria-label` | `string` |  | The action, such as "Close". Required unless `aria-labelledby` is set. |
| `aria-labelledby` | `string` |  | The id of an element whose text names the action. Required unless `aria-label` is set. |
| `children` (required) | `ReactElement<unknown, string \| JSXElementConstructor<any>>` |  | The icon, such as `<CloseIcon />`. It is decorative: the label names the button. |
| `className` | `string \| ((state: ButtonState) => string)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `focusableWhenDisabled` | `boolean` | `false` | Whether the button should be focusable when disabled. |
| `nativeButton` | `boolean` | `true` | Whether the component renders a native `<button>` element when replacing it via the `render` prop. Set to `false` if the rendered element is not a button (for example, `<div>`). |
| `render` | `ReactElement<unknown, string \| JSXElementConstructor<any>> \| ComponentRenderFn<HTMLProps, ButtonState>` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |
| `size` | `"sm" \| "md" \| "lg"` | `'md'` | Height, padding and font size. |
| `style` | `CSSProperties \| ((state: ButtonState) => CSSProperties)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `variant` | `"primary" \| "secondary" \| "outline" \| "ghost" \| "destructive"` | `ghost` | Visual style. Use `primary` for the main action of a view, and `destructive` only for actions that delete or cannot be undone. |

<!-- prettier-ignore-end -->
<!-- forge:api:end -->

Also exported: the types `ButtonIconProps` and `ButtonIconState`. The variant, size and animation types are Button's (`ButtonVariant`, `ButtonSize`, `ButtonAnimation`).

## Usage

```tsx
import { ButtonIcon } from '@victorolorunfemi/forge-ui/react';
// or, for the smallest import: '@victorolorunfemi/forge-ui/react/button-icon'
import { CloseIcon } from '@victorolorunfemi/forge-ui/icons';

<ButtonIcon aria-label="Close" onClick={close}>
  <CloseIcon />
</ButtonIcon>;
```

The default variant is `ghost`. Other variants and sizes work as on Button:

```tsx
<ButtonIcon variant="outline" size="sm" aria-label="Search">
  <SearchIcon />
</ButtonIcon>
```

Named by visible text elsewhere:

```tsx
<span id="filters-label">Filters</span>
<ButtonIcon aria-labelledby="filters-label">
  <MoreIcon />
</ButtonIcon>
```

## Composition

- The only child is one icon, from `@victorolorunfemi/forge-ui/icons` or made with `createIcon`. Text children are a type error; use `Button`.
- It has the `forge-button` and `forge-button-icon` classes, so Button's `data-*` attributes, tokens and overrides apply.
- `render`, `nativeButton`, `disabled` and `focusableWhenDisabled` behave as on Button.

## Accessibility

- Handled: native button semantics, Enter and Space activation, the focus ring, and a decorative icon (Forge icons are `aria-hidden`).
- Required: `aria-label` or `aria-labelledby`. Leaving out both is a type error. Name the action ("Close", "Open menu"), not the picture ("X", "Hamburger").
- Icons that don't come from Forge need `aria-hidden="true"`.
- Consider a tooltip with the same text for sighted mouse users, once Tooltip exists.

## Tokens used

- `--forge-button-height-{sm,md,lg}`: both the height and the width
- Every other `--forge-button-*` token, as on Button (the padding tokens don't apply)

## Do and don't

- Do use `ghost` in toolbars and headers, and `outline` when it needs to stand out from the background.
- Don't put text in it, or an icon and text together; use `Button` with `startIcon`.
- Don't use the same icon for different actions in one view.
