---
name: forge-grid
description: Use when laying out elements in columns in an app that uses Forge UI - card grids, galleries, pricing plans, dashboards, form fields in two or more columns, responsive columns that reflow without breakpoints, or replacing a div with display grid and grid-template-columns.
---

# Grid

Lays its children out in equal-width columns, with a `gap` from the spacing scale. Built with Base UI's `useRender`: a `<div>` by default, or any element through `render`.

## When to use it

- Use it for two-dimensional layout: card grids, galleries, pricing plans, dashboards, form fields in columns.
- Use it instead of a `div` with `display: grid`, `grid-template-columns` and a raw `gap`.
- Use Flex instead for a single row or column (toolbars, button groups, stacks).

## Tier

Simple: one element, no parts. `<Grid columns={3} gap="md">…</Grid>`.

## API

<!-- forge:api:start Grid -->
<!-- Generated from the component types by `pnpm nx run forge-ui-skills:generate-api`. Do not edit. -->
<!-- prettier-ignore-start -->

### `Grid`

Lays its children out in equal-width columns, with a gap from the spacing
scale. A `<div>` by default; use `render` for a semantic element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `align` | `"stretch" \| "start" \| "center" \| "end" \| "baseline"` | `stretch` | Vertical alignment of each child inside its cell. `stretch` makes every child in a row as tall as the tallest. |
| `className` | `string \| ((state: GridState) => string)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `columns` | `1 \| 2 \| 3 \| 4 \| 5 \| 6 \| 7 \| 8 \| 9 \| 10 \| 11 \| 12 \| "auto"` | `1` | The number of equal-width columns, from 1 to 12. `auto` fits as many columns as the width allows, each at least `--forge-grid-min-column-width` (15rem) wide, so the grid reflows on narrow screens without breakpoints. |
| `gap` | `"none" \| "2xs" \| "xs" \| "sm" \| "md" \| "lg" \| "xl" \| "2xl" \| "3xl"` | `none` | Space between rows and columns, from the spacing scale: `2xs` 0.25rem, `xs` 0.5rem, `sm` 0.75rem, `md` 1rem, `lg` 1.25rem, `xl` 1.5rem, `2xl` 1.75rem, `3xl` 2rem. |
| `justify` | `"stretch" \| "start" \| "center" \| "end"` | `stretch` | Horizontal alignment of each child inside its cell. `stretch` makes every child as wide as its column. |
| `render` | `RenderProp<GridState>` |  | Replaces the `<div>` with a semantic element, such as `<main />`, `<section />` or `<ul />`. |

<!-- prettier-ignore-end -->
<!-- forge:api:end -->

Also exported: the types `GridProps`, `GridState`, `GridColumns`, `GridAlign` and `GridJustify`.

## Usage

```tsx
import { Grid } from '@victorolorunfemi/forge-ui/react';
// or, for the smallest import: '@victorolorunfemi/forge-ui/react/grid'

<Grid columns={3} gap="md">
  <PlanCard plan="starter" />
  <PlanCard plan="pro" />
  <PlanCard plan="team" />
</Grid>;
```

Responsive without breakpoints: `columns="auto"` fits as many columns as the width allows, each at least `--forge-grid-min-column-width` (15rem):

```tsx
<Grid render={<ul role="list" />} columns="auto" gap="lg">
  <li>…</li>
</Grid>
```

Change the minimum column width for one grid through the token, not a raw `grid-template-columns`:

```css
.gallery {
  --forge-grid-min-column-width: 10rem;
}
```

## Composition

- `columns` is `1` to `12` or `auto`; anything else is a type error. Columns are always equal width (`minmax(0, 1fr)`), so long content wraps instead of stretching its column.
- `gap` is a named size of the spacing scale and spaces rows and columns alike. Never space children with their own margins.

  | `gap` | `2xs`     | `xs`      | `sm`      | `md`      | `lg`      | `xl`      | `2xl`     | `3xl`     |
  | ----- | --------- | --------- | --------- | --------- | --------- | --------- | --------- | --------- |
  | token | `space-1` | `space-2` | `space-3` | `space-4` | `space-5` | `space-6` | `space-7` | `space-8` |
  | value | 0.25rem   | 0.5rem    | 0.75rem   | 1rem      | 1.25rem   | 1.5rem    | 1.75rem   | 2rem      |

- `align` and `justify` position each child inside its cell (vertically and horizontally). The default, `stretch`, fills the cell.
- Defaults (1 column, gap `none`, `stretch`, `stretch`) add no attributes, so a bare `<Grid>` is a one-column grid. Set values appear as `data-columns`, `data-gap`, `data-align` and `data-justify`.
- A nested Grid never inherits its parent's column count.
- As a `ul` or `ol` it drops the bullets, indent and margins.
- `className` and `render` functions receive `{ columns, gap, align, justify }`.

## Accessibility

- Children are placed row by row in source order, so the reading and Tab order match what's on screen. Keep it that way: don't reorder cells with CSS `order` or explicit placement.
- Use `render` for landmarks and lists (`<main />`, `<section aria-label="…" />`, `<ul />`) instead of a `div`.
- Safari stops announcing a list once its bullets are removed. When the list matters to screen reader users, add `role="list"`: `render={<ul role="list" />}`.

## Tokens used

- `--forge-space-1` to `--forge-space-8`: the gap
- `--forge-grid-min-column-width` (15rem): the narrowest column with `columns="auto"`

## Do and don't

- Do use `columns="auto"` for cards that should reflow on narrow screens.
- Do pick the semantic element with `render`.
- Don't use Grid for a single row of items; use Flex.
- Don't write `grid-template-columns` with raw widths; pick a `columns` value or override `--forge-grid-min-column-width`.
