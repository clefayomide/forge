---
name: forge-flex
description: Use when laying out elements in a row or a column in an app that uses Forge UI - toolbars, button groups, stacks, headers with a title and actions, spacing between elements, alignment, wrapping, or replacing a div with display flex and a raw gap.
---

# Flex

Lays its children out in a row or a column, with a `gap` from the spacing scale. Built with Base UI's `useRender`: a `<div>` by default, or any element through `render`.

## When to use it

- Use it for one-dimensional layout: toolbars, button groups, stacks of fields or cards, a header with a title on one side and actions on the other.
- Use it instead of a `div` with `display: flex` and a raw `gap`.
- Use Grid instead for columns: card grids, galleries, form fields side by side.
- Don't add it around a single child, or to space children that already have their own layout.

## Tier

Simple: one element, no parts. `<Flex gap="xs">…</Flex>`.

## API

<!-- forge:api:start Flex -->
<!-- Generated from the component types by `pnpm nx run forge-ui-skills:generate-api`. Do not edit. -->
<!-- prettier-ignore-start -->

### `Flex`

Lays its children out in a row or a column, with a gap from the spacing
scale. A `<div>` by default; use `render` for a semantic element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `align` | `"stretch" \| "start" \| "center" \| "end" \| "baseline"` | `stretch` | Cross-axis alignment: how children line up across the direction (vertically in a row). |
| `className` | `string \| ((state: FlexState) => string)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `direction` | `"row" \| "column" \| "row-reverse" \| "column-reverse"` | `row` | Lays the children out in a `row` (side by side) or a `column` (stacked). The `-reverse` directions show them in the opposite order, but the reading and tab order still follow the source, so use them only when that order still makes sense (for example, a button row that puts the primary action last on screen but first for keyboard users). |
| `gap` | `"none" \| "2xs" \| "xs" \| "sm" \| "md" \| "lg" \| "xl" \| "2xl" \| "3xl"` | `none` | Space between the children, from the spacing scale: `2xs` 0.25rem, `xs` 0.5rem, `sm` 0.75rem, `md` 1rem, `lg` 1.25rem, `xl` 1.5rem, `2xl` 1.75rem, `3xl` 2rem. |
| `justify` | `"start" \| "center" \| "end" \| "between"` | `start` | Main-axis distribution: where children sit along the direction. `between` pushes the first and last child to the edges. |
| `render` | `RenderProp<FlexState>` |  | Replaces the `<div>` with a semantic element, such as `<main />`, `<nav />`, `<section />` or `<ul />`. |
| `wrap` | `boolean` | `false` | Lets children wrap onto more lines when they don't fit. |

<!-- prettier-ignore-end -->
<!-- forge:api:end -->

Also exported: the types `FlexProps`, `FlexState`, `FlexDirection`, `FlexAlign` and `FlexJustify`.

## Usage

```tsx
import { Flex } from '@victorolorunfemi/forge-ui/react';
// or, for the smallest import: '@victorolorunfemi/forge-ui/react/flex'

<Flex gap="xs">
  <Button variant="outline">Cancel</Button>
  <Button>Save</Button>
</Flex>;
```

A stack, and a header with the title and actions at opposite ends:

```tsx
<Flex direction="column" gap="md">…</Flex>

<Flex justify="between" align="center" gap="sm" wrap>
  <Heading level={2} size="md">Members</Heading>
  <Button startIcon={<AddIcon />}>Invite</Button>
</Flex>
```

Semantic elements through `render`:

```tsx
<Flex render={<main />} direction="column" gap="xl">…</Flex>
<Flex render={<ul role="list" />} gap="xs">
  <li>…</li>
</Flex>
```

## Composition

- `gap` is a named size of the spacing scale. Anything else is a type error; never space children with their own margins.

  | `gap` | `2xs`     | `xs`      | `sm`      | `md`      | `lg`      | `xl`      | `2xl`     | `3xl`     |
  | ----- | --------- | --------- | --------- | --------- | --------- | --------- | --------- | --------- |
  | token | `space-1` | `space-2` | `space-3` | `space-4` | `space-5` | `space-6` | `space-7` | `space-8` |
  | value | 0.25rem   | 0.5rem    | 0.75rem   | 1rem      | 1.25rem   | 1.5rem    | 1.75rem   | 2rem      |

- Defaults (`row`, gap `none`, `stretch`, `start`, no wrap) add no attributes, so a bare `<Flex>` is a plain flex row. Set values appear as `data-direction`, `data-gap`, `data-align`, `data-justify` and `data-wrap`.
- As a `ul` or `ol` it drops the bullets, indent and margins.
- `className` and `render` functions receive `{ direction, gap, align, justify, wrap }`.

## Accessibility

- `row-reverse` and `column-reverse` change only what's on screen. Screen readers and the Tab key still follow the source order, so use them only when both orders make sense, such as a dialog footer that shows the primary action last but reaches it first by keyboard.
- Use `render` for landmarks and lists (`<main />`, `<nav aria-label="…" />`, `<ul />`) instead of a `div`.
- Safari stops announcing a list once its bullets are removed. When the list matters to screen reader users, add `role="list"`: `render={<ul role="list" />}`.

## Tokens used

- `--forge-space-1` to `--forge-space-8`: the gap

## Do and don't

- Do use `gap` for spacing between children.
- Do pick the semantic element with `render`.
- Don't nest a Flex only to add a gap between two children; give the parent a `gap`.
- Don't use `justify="between"` for two items that should stay close together.
