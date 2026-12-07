---
name: forge-password-input
description: Use when adding a password field in an app that uses Forge UI - sign-in, sign-up or change-password forms, a show or hide password button, password autocomplete for password managers, translating the show-password label, or a password field inside a Base UI Field.
---

# PasswordInput

A password field built from Forge's `Input`: a password input with a button inside its end edge that shows or hides the password.

## When to use it

- Use it for every password: sign-in, sign-up and change-password forms.
- Use `Input` for values that aren't secret.

## Tier

Simple: one field, no parts. `<PasswordInput id="password" autoComplete="current-password" />`.

## API

<!-- forge:api:start PasswordInput -->
<!-- Generated from the component types by `pnpm nx run forge-ui-skills:generate-api`. Do not edit. -->
<!-- prettier-ignore-start -->

### `PasswordInput`

A password field: an Input with a button that shows or hides the
password. The password is hidden again when its form is submitted, so
browsers and password managers still treat it as a password.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `animation` | `"none" \| "ring" \| "shake" \| "glow"` | `'none'` | Opt-in motion: `ring` grows the focus ring in, `shake` shakes the input once when it becomes invalid, `glow` fades in a soft halo on focus. Reduced to no motion under `prefers-reduced-motion`. |
| `className` | `string \| ((state: InputState) => string)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `defaultValue` | `string \| number \| readonly string[]` |  | The default value of the input. Use when uncontrolled. |
| `defaultVisible` | `boolean` | `false` | Whether the password starts out shown, when uncontrolled. |
| `labels` | `Partial<PasswordInputLabels>` |  | The show-password button's name, for translation. Defaults to English. |
| `onValueChange` | `((value: string, eventDetails: { reason: "none"; event: Event; cancel: () => void; allowPropagation: () => void; isCanceled: boolean; isPropagationAllowed: boolean; trigger: Element; }) => void)` |  | Callback fired when the `value` changes. Use when controlled. |
| `onVisibleChange` | `((visible: boolean) => void)` |  | Called when the show-password button is pressed, and with `false` when the form is submitted. |
| `render` | `ReactElement<unknown, string \| JSXElementConstructor<any>> \| ComponentRenderFn<HTMLProps, InputState>` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |
| `size` | `"sm" \| "md" \| "lg"` | `md` | Height, padding and font size, matching Button's sizes so they line up in a row. (The native `size` attribute, a width in characters, isn't available: set the width with CSS.) |
| `style` | `CSSProperties \| ((state: InputState) => CSSProperties)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `value` | `string \| number \| readonly string[]` |  | The value of the input. Use when controlled. |
| `visible` | `boolean` |  | Whether the password is shown as plain text. Use with `onVisibleChange` when controlled. |

<!-- prettier-ignore-end -->
<!-- forge:api:end -->

It also takes every Input prop (`size`, `animation`, `className`, `value`, `onValueChange`, `aria-invalid`, …) except `type`, which it sets itself. Also exported: the types `PasswordInputProps` and `PasswordInputLabels`, and the icons `ShowIcon` and `HideIcon`.

## Usage

```tsx
import { Flex, Label, PasswordInput } from '@victorolorunfemi/forge-ui/react';
// or, for the smallest import: '@victorolorunfemi/forge-ui/react/password-input'

<Flex direction="column" gap="xs">
  <Label htmlFor="password">Password</Label>
  <PasswordInput
    id="password"
    name="password"
    autoComplete="current-password"
  />
</Flex>;
```

A new password, translated, inside a Base UI Field:

```tsx
<Field.Root>
  <Field.Label>Nouveau mot de passe</Field.Label>
  <PasswordInput
    autoComplete="new-password"
    labels={{ show: 'Afficher le mot de passe' }}
  />
  <Field.Description>Au moins 12 caractères.</Field.Description>
</Field.Root>
```

Controlled visibility:

```tsx
const [visible, setVisible] = useState(false);
<PasswordInput
  aria-label="Password"
  visible={visible}
  onVisibleChange={setVisible}
/>;
```

## Composition

- It wraps the Input and the button in a Forge `Flex` row (`<div class="forge-flex forge-password-input">`). `ref`, `className` and every other prop go to the `<input>`, so it behaves like Input in forms and Fields.
- Like Input, it fills its container's width, and its `size` matches Button's heights.
- The button is a ghost ButtonIcon sized to fit inside the input at every size.
- The password is hidden again when its form submits (`onVisibleChange(false)` is called), so browsers and password managers still treat it as a password. A controlled parent that keeps `visible` true gets the text back after the submit.
- Edge's own reveal button for password fields is hidden, so there is only one.

## Accessibility

- Label the field like any Input: `Label` with `htmlFor`, `Field.Label`, or `aria-label`.
- The button is a toggle: its name stays "Show password" and `aria-pressed` says whether the password is shown. It controls the input (`aria-controls`).
- Pressing it with a pointer keeps the caret in the input; keyboard users reach it with Tab after the input and press Enter or Space.
- `disabled` disables the input and the button together.
- Set `autoComplete` to `current-password` or `new-password`.

## Animations

`animation` is Input's (`ring`, `shake`, `glow`), passed to the input. The button has no motion.

## Tokens used

- `--forge-password-input-inset` (`--forge-space-1`): the gap between the button and the input's border
- Input's tokens, and `--forge-input-height-sm|md|lg` for the button's size
- `--forge-muted-foreground` (button icon), `--forge-foreground` (on hover)

## Do and don't

- Do set `autoComplete` and `name`, so password managers work.
- Do translate the button's name with `labels` on non-English pages.
- Don't add your own show/hide button next to an Input; use PasswordInput.
- Don't change the button's name to "Hide password" when shown; `aria-pressed` already says so.
