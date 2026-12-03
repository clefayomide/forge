---
name: forge-button-link
description: Use when a link should look like a button in an app that uses Forge UI - call-to-action links, "Get started" or "See pricing" links, router links (Next.js, React Router) styled as buttons, or links that open in a new tab.
---

# ButtonLink

A link styled as a Button. It renders a real `<a>` (through Base UI's `useRender`), so assistive technology announces a link and browsers treat it as one.

## When to use it

- Use it when the click navigates: a call to action such as "Get started" or "See pricing".
- Use `Button` when the click does something on the page (save, open a dialog, submit).
- Use a plain text link inside sentences and lists of links.
- Never use `<Button render={<a />}>` for navigation: it is announced as a button.

## Tier

Simple: one element, no parts. `<ButtonLink href="/pricing">See pricing</ButtonLink>`.

## API

<!-- forge:api:start ButtonLink -->
<!-- Generated from the component types by `pnpm nx run forge-ui-skills:generate-api`. Do not edit. -->
<!-- prettier-ignore-start -->

### `ButtonLink`

A link styled as a Button. It renders a real `<a>`, so assistive
technology announces it as a link and it behaves like one (Enter follows
it, middle-click opens a new tab). Use it when the click navigates.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `animation` | `"none" \| "press" \| "lift" \| "shine"` | `none` | Opt-in motion, as on Button: `press`, `lift` or `shine`. Reduced to no motion under `prefers-reduced-motion`. |
| `className` | `string \| ((state: ButtonLinkState) => string)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `endIcon` | `ReactNode` |  | Icon after the label, such as `<ExternalLinkIcon />`. Decorative. |
| `render` | `RenderProp<ButtonLinkState>` |  | Replaces the `<a>` with a router link, such as `<Link href="/pricing" />` from Next.js. The element must render an `<a>`. |
| `size` | `"sm" \| "md" \| "lg"` | `md` | Height, padding and font size. |
| `startIcon` | `ReactNode` |  | Icon before the label, such as `<AddIcon />`. Decorative. |
| `variant` | `"primary" \| "secondary" \| "outline" \| "ghost" \| "destructive"` | `primary` | Visual style, as on Button. Use `primary` for the main call to action of a view. |

<!-- prettier-ignore-end -->
<!-- forge:api:end -->

Also exported: the types `ButtonLinkProps` and `ButtonLinkState`. The variant, size and animation types are Button's (`ButtonVariant`, `ButtonSize`, `ButtonAnimation`). Every other `<a>` attribute (`href`, `target`, `rel`, `download`) is passed through.

## Usage

```tsx
import { ButtonLink } from '@victorolorunfemi/forge-ui/react';
// or, for the smallest import: '@victorolorunfemi/forge-ui/react/button-link'

<ButtonLink href="/pricing">See pricing</ButtonLink>;
```

With a router, pass its link to `render`. The router link must render an `<a>`:

```tsx
import Link from 'next/link';

<ButtonLink variant="outline" render={<Link href="/settings" />}>
  Settings
</ButtonLink>;
```

A link that opens a new tab says so in its label and shows the icon:

```tsx
import { ExternalLinkIcon } from '@victorolorunfemi/forge-ui/icons';

<ButtonLink
  href="https://example.com/docs"
  target="_blank"
  rel="noreferrer"
  endIcon={<ExternalLinkIcon />}
>
  Docs (opens in a new tab)
</ButtonLink>;
```

## Composition

- Same `variant`, `size`, `animation`, `startIcon` and `endIcon` as Button, and the same `forge-button` class, tokens and `data-*` attributes, plus `forge-button-link` for link-only overrides.
- `className` and `render` functions receive `{ variant, size, animation, startIcon, endIcon }`.
- An app's own unlayered `a { … }` rule beats Forge's layer. Scope it to text links, for example `a:not(.forge-button)`, so it doesn't restyle ButtonLink.

## Accessibility

- Handled: link semantics, Enter to follow, focus ring, decorative Forge icons. Like any link, Space does not activate it.
- Links can't be disabled. Don't render one without a destination; show a disabled `Button` or plain text instead.
- The label describes the destination ("View invoice"), never "Click here".
- Say in the label when a link opens a new tab, not only with the icon.

## Tokens used

- Every `--forge-button-*` token, as on Button

## Do and don't

- Do use one `primary` ButtonLink or Button per view, for its main action.
- Don't use ButtonLink for actions that don't navigate; use `Button`.
- Don't put `onClick` logic on it that stops navigation; use `Button`.
