---
name: forge-heading
description: Use when adding, styling or changing a heading or title in an app that uses Forge UI - page, section, card or dialog titles, h1 to h6, heading sizes, the document outline, or heading entrance animations.
---

# Heading

A section heading, `<h1>` to `<h6>`, built with Base UI's `useRender`. `level` sets the element and the document outline; `size` sets how big it looks.

## When to use it

- Use it for titles of pages, sections, cards and dialogs.
- Don't use it for body copy, form labels, or to make text bold or large.

## Tier

Simple: one element, no parts. `<Heading level={2}>Billing</Heading>`.

## API

<!-- forge:api:start Heading -->
<!-- Generated from the component types by `pnpm nx run forge-ui-skills:generate-api`. Do not edit. -->
<!-- prettier-ignore-start -->

### `Heading`

A section heading, `<h1>` to `<h6>`. The level sets the document outline;
the size is chosen separately, so a level 2 heading can look small.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `animation` | `"none" \| "fade-in" \| "slide-up" \| "blur-in"` | `none` | Opt-in entrance motion, played once when the heading mounts: `fade-in`, `slide-up` (fades in while rising) or `blur-in` (fades in from a blur). Under `prefers-reduced-motion`, a short fade without movement. |
| `className` | `string \| ((state: HeadingState) => string)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `level` | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | `2` | The heading level, which sets the element (`<h1>` to `<h6>`). Follow the document outline: one `1` per page, and no skipped levels. |
| `render` | `RenderProp<HeadingState>` |  | Replaces the `<h1>`–`<h6>` element, for example to compose it with another component's title part. |
| `size` | `"sm" \| "md" \| "lg" \| "xl" \| "2xl"` |  | Visual size, independent of the level. Defaults by level: 1 `xl`, 2 `lg`, 3 `md`, 4 to 6 `sm`. |

<!-- prettier-ignore-end -->
<!-- forge:api:end -->

Also exported: the types `HeadingProps`, `HeadingState`, `HeadingLevel`, `HeadingSize` and `HeadingAnimation`.

## Usage

```tsx
import { Heading } from '@victorolorunfemi/forge-ui/react';
// or, for the smallest import: '@victorolorunfemi/forge-ui/react/heading'

<Heading level={1}>Billing</Heading>;
```

Without `size`, each level has a default: 1 `xl`, 2 `lg`, 3 `md`, 4 to 6 `sm`. Change the size, never the level, to make a heading look bigger or smaller:

```tsx
// A level 2 in the outline that looks small, such as a card title.
<Heading level={2} size="sm">
  Recent invoices
</Heading>
```

An entrance animation, played once when the heading mounts:

```tsx
<Heading level={1} size="2xl" animation="slide-up">
  Welcome back
</Heading>
```

## Composition

- The heading has no margin; spacing belongs to the layout around it (a `gap` or the parent's padding).
- It uses `--forge-foreground` and inherits the font family. Long headings wrap with balanced lines.
- `render` replaces the element, for example to compose it with another component's title part. `className` and `render` functions receive `{ level, size, animation }`.

## Accessibility

- One level 1 per page, and no skipped levels: a 2 is followed by a 3, not a 4.
- The level is the semantics; the size is only the look. Screen reader users navigate by level.
- Under `prefers-reduced-motion: reduce`, every entrance animation becomes a short fade with no movement or blur, so the heading still appears gently.

## Animations

`animation` is opt-in and plays once on mount: `fade-in` fades the heading in, `slide-up` fades it in while it rises, and `blur-in` fades it in from a blur. Use it for the main heading of a page or hero, not for every heading.

## Tokens used

- `--forge-text-lg` to `--forge-text-4xl`: the sizes `sm` to `2xl`
- `--forge-font-weight-heading`: weight
- `--forge-leading-heading-sm` to `-2xl` and `--forge-tracking-heading-sm` to `-2xl`: line height and letter spacing per size, both tighter as the heading grows (1.3 and -0.011em at `sm`, 1.1 and -0.025em at `2xl`)
- `--forge-leading-heading`, `--forge-tracking-heading`: the `lg` size's values, which the per-size tokens alias, so overriding them changes `lg` only
- `--forge-foreground`: the colour
- `--forge-entrance-offset`, `--forge-entrance-blur`, `--forge-duration-slow`, `--forge-ease-out`: the entrance animations (shared with Text)

## Do and don't

- Do keep headings short and specific: "Recent invoices", not "Here are your recent invoices".
- Don't skip levels to get a smaller heading; set `size`.
- Don't add margins to the heading; space it from the layout.
