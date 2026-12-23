---
name: forge-textarea
description: Use when adding, styling or changing a multi-line text field in an app that uses Forge UI - messages, comments, descriptions, notes or bios, textarea rows and height, resizing or auto-growing with the text, a character limit, invalid or disabled textareas, validating a textarea with Base UI Field, or textarea focus and error animations.
---

# Textarea

A multi-line text field: Forge's `Input` rendered as a native `<textarea>`. It has Input's sizes, colours, states and animations, and works inside a Base UI Field.

## When to use it

- Use it for text that runs over several lines: messages, comments, descriptions, notes, bios.
- Use `Input` for one line, even a long one (a title, a URL).

## Tier

Simple: one element, no parts. `<Textarea id="message" rows={4} />`.

## API

<!-- forge:api:start Textarea -->
<!-- Generated from the component types by `pnpm nx run forge-ui-skills:generate-api`. Do not edit. -->
<!-- prettier-ignore-start -->

### `Textarea`

A multi-line text field: Forge's Input rendered as a `<textarea>`, so it
has Input's sizes, states and animations and works inside a Base UI
Field. Its height comes from `rows`; `resize` decides whether people can
drag it taller or it grows with the text.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `animation` | `"none" \| "ring" \| "shake" \| "glow"` | `'none'` | Opt-in motion, as on Input: `ring` grows the focus ring in, `shake` shakes it once when it becomes invalid, `glow` fades in a soft halo on focus. Reduced to no motion under `prefers-reduced-motion`. |
| `className` | `string \| ((state: InputState) => string)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `defaultValue` | `string` |  | The starting value, when uncontrolled. |
| `onValueChange` | `((value: string, eventDetails: { reason: "none"; event: Event; cancel: () => void; allowPropagation: () => void; isCanceled: boolean; isPropagationAllowed: boolean; trigger: Element; }) => void)` |  | Callback fired when the `value` changes. Use when controlled. |
| `resize` | `"vertical" \| "none" \| "auto"` | `vertical` | Who sets the height: `vertical` lets people drag it taller, `none` keeps `rows`, `auto` grows with the text (up to `--forge-textarea-max-height`; browsers without CSS `field-sizing` fall back to `vertical`). |
| `rows` | `number` | `3` | Visible lines of text, and the starting height with `resize="auto"`. |
| `size` | `"sm" \| "md" \| "lg"` | `'md'` | Padding and font size, matching Input's sizes. |
| `style` | `CSSProperties \| ((state: InputState) => CSSProperties)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `value` | `string` |  | The value. Use with `onValueChange` when controlled. |

<!-- prettier-ignore-end -->
<!-- forge:api:end -->

It also takes every native textarea prop (`name`, `placeholder`, `maxLength`, `required`, `readOnly`, `wrap`, `cols`, `onChange`, `onKeyDown`, `aria-*`, …). Also exported: the types `TextareaProps`, `TextareaState`, `TextareaSize`, `TextareaResize` and `TextareaAnimation`.

## Usage

```tsx
import { Flex, Label, Textarea } from '@victorolorunfemi/forge-ui/react';
// or, for the smallest import: '@victorolorunfemi/forge-ui/react/textarea'

<Flex direction="column" gap="xs">
  <Label htmlFor="message">Message</Label>
  <Textarea id="message" name="message" rows={4} maxLength={500} />
</Flex>;
```

Growing with the text, inside a Base UI Field:

```tsx
<Field.Root>
  <Field.Label>Bio</Field.Label>
  <Textarea resize="auto" rows={2} required />
  <Field.Description>A few lines about you.</Field.Description>
  <Field.Error match="valueMissing">Tell us about you.</Field.Error>
</Field.Root>
```

Controlled:

```tsx
const [note, setNote] = useState('');
<Textarea aria-label="Note" value={note} onValueChange={setNote} />;
```

## Composition

- It's an Input: the element has both classes (`forge-input forge-textarea`), so Input's tokens and state rules apply, and overriding `--forge-input` changes both.
- `rows` (3) sets the visible lines. `resize`: `vertical` (default) lets people drag it taller; `none` keeps `rows`; `auto` grows with the text from `rows` up to `--forge-textarea-max-height` (20rem), then scrolls. `auto` uses CSS `field-sizing`; browsers without it (Firefox, older Safari) fall back to `vertical`.
- The value goes through Base UI: use `value` with `onValueChange` (the string) or `defaultValue`. `onChange` still receives the native textarea event.
- `ref` reaches the `<textarea>`. `className` and `style` take a string/object or a function of the state, as on Input.
- It fills its container's width, like Input: set the width on the container (or with `className`/`style`), not with `cols`, which has no visible effect. `size` sets the padding and font size; with `rows={1}` it's exactly as tall as an Input of the same size, so they line up in a row.

## Accessibility

- Label it like any Input: `Label` with `htmlFor`, `Field.Label`, or `aria-label`. A placeholder is not a label.
- Enter adds a line; it never submits the form.
- Set `aria-invalid` when the value is wrong and describe the error with `aria-describedby`; inside a Field, validation sets both. In forced colours the invalid border gets thicker, as the red is lost.
- `disabled` removes it from the tab order; `readOnly` keeps it focusable and selectable.
- Say the limit in the label or description when you set `maxLength`; the browser just stops accepting input.

## Animations

Input's: `ring` grows the focus ring in, `shake` shakes it once when it becomes invalid, `glow` fades in a halo on focus. Removed under `prefers-reduced-motion: reduce` (the glow shows without fading in).

## Tokens used

- `--forge-input-height-sm|md|lg` (Input's): one line is exactly as tall as an Input of the same size; the vertical padding is derived from it
- `--forge-textarea-max-height` (20rem): the tallest `resize="auto"` grows
- Input's tokens: `--forge-input` (border), `--forge-input-padding-*`, `--forge-ring`, `--forge-destructive`, `--forge-opacity-disabled`, the animation tokens

## Do and don't

- Do set `rows` to roughly the length you expect.
- Do use `resize="auto"` for short answers that might grow, such as a bio.
- Don't use `resize="none"` with few rows for long text; people can't see what they wrote.
- Don't build your own auto-growing textarea with JavaScript; use `resize="auto"`.
