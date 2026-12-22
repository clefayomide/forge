---
name: forge-label
description: Use when adding, styling or changing a form label in an app that uses Forge UI - labels for inputs, textareas, selects, checkboxes and switches, tying a label to its control with htmlFor or by wrapping it, disabled labels, labels with a hint or description, or naming a group of controls.
---

# Label

A caption for a form control, built with Base UI's `useRender`: a `<label>`, tied to its control by `htmlFor` or by wrapping it.

## When to use it

- Give every input, textarea, select, checkbox and switch a visible Label, even when it has a placeholder.
- Use `Text` for text that isn't tied to a control, and `Heading` for a section title.

## Tier

Simple: one element, no parts. `<Label htmlFor="email">Email</Label>`.

## API

<!-- forge:api:start Label -->
<!-- Generated from the component types by `pnpm nx run forge-ui-skills:generate-api`. Do not edit. -->
<!-- prettier-ignore-start -->

### `Label`

A caption for a form control: a `<label>`, tied to its control by
`htmlFor` or by wrapping it. Clicking it focuses or toggles the control;
double-clicking it doesn't select its text.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `animation` | `"none" \| "fade-in"` | `none` | Opt-in entrance motion, played once when the label mounts: `fade-in`. Under `prefers-reduced-motion`, a shorter fade. |
| `className` | `string \| ((state: LabelState) => string)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `disabled` | `boolean` | `false` | Shows the label as disabled, to match a disabled control. It only changes the styling: disable the control itself as well. |
| `render` | `RenderProp<LabelState>` |  | Replaces the `<label>`. Keep a `<label>` (the default) for form controls; a label for something that isn't a form control, such as a group, can render a `<span />` that the group names with `aria-labelledby`. |

<!-- prettier-ignore-end -->
<!-- forge:api:end -->

Also exported: the types `LabelProps`, `LabelState` and `LabelAnimation`.

## Usage

```tsx
import { Flex, Input, Label } from '@victorolorunfemi/forge-ui/react';
// or, for the smallest import: '@victorolorunfemi/forge-ui/react/label'

<Flex direction="column" gap="xs">
  <Label htmlFor="email">Email</Label>
  <Input id="email" type="email" />
</Flex>;
```

Wrapping the control. The label is inline text, so links and spans inside it flow as one sentence:

```tsx
<Label>
  <input type="checkbox" /> I agree to the <a href="/terms">terms of service</a>
</Label>
```

A hint below the control, linked with `aria-describedby`:

```tsx
<Flex direction="column" gap="xs">
  <Label htmlFor="billing">Billing email</Label>
  <Input id="billing" type="email" aria-describedby="billing-hint" />
  <Text id="billing-hint" size="sm" tone="muted">
    Invoices are sent to this address.
  </Text>
</Flex>
```

## Composition

- Label has no margin and no gap; space it from its control with the layout (`<Flex direction="column" gap="xs">`). A wrapped control brings its own spacing.
- `htmlFor` must match the control's `id`. When the control is inside the Label, `htmlFor` isn't needed.
- To name something that isn't a form control, such as a group of radios, render a `<span />` and point the group at it: `<Label id="plan-label" render={<span />}>Plan</Label>` with `aria-labelledby="plan-label"` on the group.
- `className` and `render` functions receive `{ disabled, animation }`.

## Accessibility

- The label is the control's accessible name; clicking it focuses the control, or toggles a checkbox.
- Double-clicking the label doesn't select its text, so repeated clicks on a checkbox's label don't highlight it. Double-clicking inside a wrapped input still selects the input's text.
- `disabled` only dims the label. Disable the control itself too, or it stays usable.
- Don't rely on colour or an asterisk alone to show a field is required: put `required` on the control and say "(required)" or "(optional)" in the text.
- Under `prefers-reduced-motion: reduce`, the entrance becomes a shorter fade.

## Animations

`animation="fade-in"` is opt-in and plays once on mount. Use it when a field appears in place (a revealed option), not for every form.

## Tokens used

- `--forge-label-font-weight` (500): the label's own token, overridable on `:root`
- `--forge-text-base`, `--forge-leading-normal`, `--forge-tracking-normal`, `--forge-foreground`: type and colour
- `--forge-opacity-disabled`: `disabled`
- `--forge-duration-slow`, `--forge-ease-out`: the entrance animation

## Do and don't

- Do tie every Label to its control, with `htmlFor` or by wrapping it.
- Do disable the control as well as the Label.
- Don't use a placeholder instead of a Label; placeholders disappear as soon as someone types.
- Don't use `Text render={<label />}`; use Label.
