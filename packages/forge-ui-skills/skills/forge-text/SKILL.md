---
name: forge-text
description: Use when adding, styling or changing body copy in an app that uses Forge UI - paragraphs, descriptions, hints, captions, fine print, muted or secondary text, inline text, numbers and amounts that should line up, code-like values such as IDs, keys and commands in a monospace font, or text entrance animations.
---

# Text

Body copy, built with Base UI's `useRender`: a `<p>` by default, with a size, a tone, and optional tabular numbers or monospace font.

## When to use it

- Use it for paragraphs, descriptions, hints, captions, timestamps and numbers.
- Use `Heading` for titles, never large or bold Text.

## Tier

Simple: one element, no parts. `<Text tone="muted">Last updated today</Text>`.

## API

<!-- forge:api:start Text -->
<!-- Generated from the component types by `pnpm nx run forge-ui-skills:generate-api`. Do not edit. -->
<!-- prettier-ignore-start -->

### `Text`

Body copy: a `<p>` by default, with a size, a tone, and optional tabular
numbers or monospace font. Use `render` for other elements, such as `<span />`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `animation` | `"none" \| "fade-in" \| "slide-up" \| "blur-in"` | `none` | Opt-in entrance motion, played once when the text mounts: `fade-in`, `slide-up` (fades in while rising) or `blur-in` (fades in from a blur). Under `prefers-reduced-motion`, a short fade without movement. |
| `className` | `string \| ((state: TextState) => string)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `mono` | `boolean` | `false` | Sets the text in the monospace font, for code-like values such as IDs, keys, file names and commands. It changes only the font: pair it with `render={<code />}` when the text is code. |
| `render` | `RenderProp<TextState>` |  | Replaces the `<p>`, for example with `<span />` for text inside a line, or `<time />`. |
| `size` | `"xs" \| "sm" \| "md" \| "lg"` | `md` | Font size: `xs` for fine print, `sm` for secondary text, `md` for body copy, `lg` for lead paragraphs. |
| `tabular` | `boolean` | `false` | Gives every digit the same width, so numbers line up in columns and don't shift as they change. |
| `tone` | `"default" \| "muted"` | `default` | Colour: `default` for body copy, `muted` for secondary text such as descriptions, hints and timestamps. |

<!-- prettier-ignore-end -->
<!-- forge:api:end -->

Also exported: the types `TextProps`, `TextState`, `TextSize`, `TextTone` and `TextAnimation`.

## Usage

```tsx
import { Text } from '@victorolorunfemi/forge-ui/react';
// or, for the smallest import: '@victorolorunfemi/forge-ui/react/text'

<Text>Invoices are sent on the first day of each month.</Text>;
```

Sizes and tones:

```tsx
<Text size="lg">A lead paragraph under a page title.</Text>
<Text size="sm" tone="muted">Visible to everyone in your workspace.</Text>
<Text size="xs" tone="muted">Prices exclude tax.</Text>
```

Numbers that line up or change in place, and inline text through `render`:

```tsx
<Text tone="muted">
  Your next invoice of{' '}
  <Text render={<span />} tabular tone="default">
    $1,204.00
  </Text>{' '}
  is due on 1 January.
</Text>
```

Code-like values in the monospace font; add `render={<code />}` when the text is code:

```tsx
<Text mono>pk_live_51HxQ2eKb8</Text>
<Text tone="muted">
  Run <Text render={<code />} mono tone="default">pnpm build</Text> first.
</Text>
```

## Composition

- Text has no margin; spacing belongs to the layout around it (a `gap` or the parent's padding).
- Pair it with `Heading`: a heading followed by `<Text tone="muted">` is the standard title and description.
- `render` changes the element: `<span />` inside a line, `<time />` for dates, never `<label />` (use `Label`). `className` and `render` functions receive `{ size, tone, tabular, mono, animation }`.

## Accessibility

- `muted` meets text contrast (4.5:1) on the background and card colours, in both modes. Don't put it on other coloured fills.
- Don't convey meaning by tone alone: say "Error: …", not just a red colour.
- Under `prefers-reduced-motion: reduce`, every entrance animation becomes a short fade with no movement or blur, so the text still appears gently.

## Animations

`animation` is opt-in and plays once on mount: `fade-in`, `slide-up` (fades in while rising) and `blur-in` (fades in from a blur), the same as Heading. Use it for a hero or empty state, not for every paragraph.

## Tokens used

- `--forge-text-xs`, `--forge-text-sm`, `--forge-text-base`, `--forge-text-lg`: the sizes `xs` to `lg`
- `--forge-foreground`, `--forge-muted-foreground`: the tones
- `--forge-font-mono`: `mono`
- `--forge-leading-normal`: line height
- `--forge-tracking-normal` (`md`), `--forge-tracking-xs`, `--forge-tracking-sm`, `--forge-tracking-lg`: letter spacing per size; small text stays open (0) for legibility, larger text is tighter
- `--forge-entrance-offset`, `--forge-entrance-blur`, `--forge-duration-slow`, `--forge-ease-out`: the entrance animations (shared with Heading)

## Do and don't

- Do use `tabular` for amounts in columns, totals and timers.
- Do use `mono` for IDs, keys, file names and commands; `mono` alone doesn't make text code, so add `render={<code />}` for code.
- Do use `muted` for secondary text: descriptions, hints, timestamps.
- Don't use Text as a heading, or Heading for emphasis inside a paragraph.
- Don't add margins to Text; space it from the layout.
