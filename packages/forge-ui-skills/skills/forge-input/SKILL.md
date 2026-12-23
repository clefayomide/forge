---
name: forge-input
description: Use when adding, styling or changing a single-line text field in an app that uses Forge UI - email, password, search, number, URL, phone or file inputs, input sizes next to buttons, invalid or disabled inputs, read-only values, validating an input with Base UI Field, or input focus and error animations.
---

# Input

A single-line text field, built on Base UI's `Input`: a native `<input>` that works on its own or inside a Base UI Field, which labels, describes and validates it automatically.

## When to use it

- Use it for short free text: names, emails, passwords, search terms, numbers, URLs.
- Use it for text-like types: `text`, `email`, `password`, `search`, `number`, `url`, `tel`, the date and time types, and `file`. For a compact file picker that lists the chosen files and lets people remove them, use Upload.
- Not for `checkbox`, `radio`, `range` or `color`: they render as full-width text boxes. Use Checkbox, Switch or Select for choices, and Textarea for several lines.

## Tier

Simple: one element, no parts. `<Input id="email" type="email" />`.

## API

<!-- forge:api:start Input -->
<!-- Generated from the component types by `pnpm nx run forge-ui-skills:generate-api`. Do not edit. -->
<!-- prettier-ignore-start -->

### `Input`

A single-line text field: a native `<input>`. Built on Base UI's `Input`,
so inside a Field it is labelled, described and validated automatically.
Mark it invalid on its own with `aria-invalid`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `animation` | `"none" \| "ring" \| "shake" \| "glow"` | `none` | Opt-in motion: `ring` grows the focus ring in, `shake` shakes the input once when it becomes invalid, `glow` fades in a soft halo on focus. Reduced to no motion under `prefers-reduced-motion`. |
| `className` | `string \| ((state: InputState) => string)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `defaultValue` | `string \| number \| readonly string[]` |  | The default value of the input. Use when uncontrolled. |
| `onValueChange` | `((value: string, eventDetails: { reason: "none"; event: Event; cancel: () => void; allowPropagation: () => void; isCanceled: boolean; isPropagationAllowed: boolean; trigger: Element; }) => void)` |  | Callback fired when the `value` changes. Use when controlled. |
| `render` | `ReactElement<unknown, string \| JSXElementConstructor<any>> \| ComponentRenderFn<HTMLProps, InputState>` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |
| `size` | `"sm" \| "md" \| "lg"` | `md` | Height, padding and font size, matching Button's sizes so they line up in a row. (The native `size` attribute, a width in characters, isn't available: set the width with CSS.) |
| `style` | `CSSProperties \| ((state: InputState) => CSSProperties)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `value` | `string \| number \| readonly string[]` |  | The value of the input. Use when controlled. |

<!-- prettier-ignore-end -->
<!-- forge:api:end -->

It also takes every native `<input>` attribute (`type`, `name`, `placeholder`, `required`, `readOnly`, `autoComplete`, …) except `size`. Also exported: the types `InputProps`, `InputState`, `InputSize` and `InputAnimation`.

## Usage

```tsx
import { Flex, Input, Label, Text } from '@victorolorunfemi/forge-ui/react';
// or, for the smallest import: '@victorolorunfemi/forge-ui/react/input'

<Flex direction="column" gap="xs">
  <Label htmlFor="email">Email</Label>
  <Input id="email" type="email" autoComplete="email" />
</Flex>;
```

Invalid, with the error tied to the input:

```tsx
<Flex direction="column" gap="xs">
  <Label htmlFor="email">Email</Label>
  <Input id="email" type="email" aria-invalid aria-describedby="email-error" />
  <Text id="email-error" size="sm">
    Enter an email address, like ada@example.com.
  </Text>
</Flex>
```

Inside a Base UI Field, which links the label, description and error and sets `aria-invalid` from validation:

```tsx
import { Field } from '@base-ui/react/field';

<Field.Root validationMode="onBlur">
  <Field.Label>Email</Field.Label>
  <Input type="email" required />
  <Field.Error match="valueMissing">Enter an email.</Field.Error>
</Field.Root>;
```

Controlled, with the value as a string:

```tsx
const [query, setQuery] = useState('');
<Input
  aria-label="Search"
  type="search"
  value={query}
  onValueChange={setQuery}
/>;
```

## Composition

- Input fills the width of its container (`inline-size: 100%`). Set a narrower width on the container, or with `className`.
- Its `size` sets the same heights as Button's (`sm` 32px, `md` 36px, `lg` 40px), so an input and a button line up in a row.
- The native `size` attribute (a width in characters) isn't available, because `size` is Forge's size.
- `data-filled`, `data-touched`, `data-dirty` and `data-valid` are only set inside a Field; `data-disabled` is always set when disabled.
- `className` and `render` functions receive Base UI's Input state (`disabled`, `valid`, `touched`, `dirty`, `filled`, `focused`).

## Accessibility

- Every Input needs a label: a `Label` with `htmlFor`, a `Field.Label`, or `aria-label` when its purpose is shown another way (a search icon). A placeholder is not a label.
- Mark a wrong value with `aria-invalid` and point `aria-describedby` at the error text; the border alone isn't enough. In forced colours, where the red is lost, the invalid border gets thicker.
- Use `readOnly`, not `disabled`, for a value people should read or copy: disabled inputs are skipped by Tab and dimmed.
- Set `type` and `autoComplete` so phones show the right keyboard and browsers can fill the value.
- The focus ring is never removed; it turns destructive when the input is invalid.
- The border reaches 3:1 against the background, card and popover colours in both modes, but only 2.8:1 on `--forge-muted` in light mode: avoid placing inputs on muted panels.
- An input disabled by a native `<fieldset disabled>` is dimmed like one with `disabled`.

## Animations

- `ring`: the focus ring grows in from the border.
- `glow`: a soft halo in the focus colour fades in around the ring.
- `shake`: shakes once when the input becomes invalid (when `aria-invalid` or Field validation turns on). It also plays if an input mounts invalid.
- Under `prefers-reduced-motion`, `ring` and `shake` don't move, and the glow appears without fading in.

## Tokens used

- `--forge-input-height-sm|md|lg`, `--forge-input-padding-sm|md|lg`: sizes (heights match Button's)
- `--forge-input-file-gap`, `--forge-input-file-font-weight`: the file picker's button
- `--forge-input-shake-offset`, `--forge-input-glow-size`, `--forge-input-glow-strength`: the animations
- `--forge-input` (border), `--forge-background`, `--forge-foreground`, `--forge-muted-foreground` (placeholder), `--forge-ring`, `--forge-destructive` (invalid), `--forge-border-width-strong` (invalid, in forced colours), `--forge-opacity-disabled`

## Do and don't

- Do give every input a visible label and the right `type`.
- Do describe what's wrong in text when it's invalid.
- Don't use a placeholder as the label, or for essential hints; it disappears while typing.
- Don't disable an input just to show a value; use `readOnly`.
