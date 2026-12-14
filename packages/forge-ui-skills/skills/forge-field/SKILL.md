---
name: forge-field
description: Use when building a form field in an app that uses Forge UI - a label, hint and error around an Input, Textarea, PasswordInput or Upload, required fields, validation messages, when to validate (on submit, blur or change), custom validation, disabled fields, checkbox or radio options, or linking descriptions and errors to a control with aria-describedby.
---

# Field

Groups a form control with its label, description and error, and validates it. Built on Base UI's Field: the label names the control and the description and error describe it, with no ids to wire.

## When to use it

- Wrap every labelled control in a form: Input, Textarea, PasswordInput, Upload (and later Checkbox, Switch, Select).
- Use a standalone `Label` with `htmlFor` only outside a form flow, such as a search box in a header.

## Tier

Compound, with Base UI's part names. The control goes inside `Field.Root` directly; there's no `Field.Control`, as Forge's controls are Base UI field controls already.

## API

<!-- forge:api:start Field.Root Field.Label Field.Description Field.Error -->
<!-- Generated from the component types by `pnpm nx run forge-ui-skills:generate-api`. Do not edit. -->
<!-- prettier-ignore-start -->

### `Field.Root`

Groups a form control with its label, description and error, and
validates it. Put an Input, Textarea, PasswordInput or Upload inside it
directly: the parts are linked automatically.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `actionsRef` | `RefObject<FieldRootActions \| null>` |  | A ref to imperative actions. - `validate`: Validates the field when called. |
| `animation` | `"none" \| "fade-in" \| "slide-down"` | `none` | Opt-in motion for the error message as it appears: `fade-in` or `slide-down`. Under `prefers-reduced-motion`, a short fade without movement. |
| `className` | `string \| ((state: FieldRootState) => string)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `dirty` | `boolean` |  | Whether the field's value has been changed from its initial value. Useful when the field state is controlled by an external library. |
| `disabled` | `boolean` | `false` | Whether the component should ignore user interaction. Takes precedence over the `disabled` prop on the `<Field.Control>` component. |
| `invalid` | `boolean` |  | Whether the field is invalid. Useful when the field state is controlled by an external library. |
| `name` | `string` |  | Identifies the field when a form is submitted. Takes precedence over the `name` prop on the `<Field.Control>` component. |
| `render` | `ReactElement<unknown, string \| JSXElementConstructor<any>> \| ComponentRenderFn<HTMLProps, FieldRootState>` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |
| `style` | `CSSProperties \| ((state: FieldRootState) => CSSProperties)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |
| `touched` | `boolean` |  | Whether the field has been touched. Useful when the field state is controlled by an external library. |
| `validate` | `((value: unknown, formValues: Record<string, any>) => string \| void \| string[] \| Promise<string \| void \| string[] \| null> \| null)` |  | A function for custom validation. Return a string or an array of strings with the error message(s) if the value is invalid. Returning nothing, `null`, an empty string, or an empty array means the value is valid. Asynchronous functions are supported, but they do not prevent form submission when using `validationMode="onSubmit"`. |
| `validationDebounceTime` | `number` | `0` | How long to wait between `validate` callbacks if `validationMode="onChange"` is used. Specified in milliseconds. |
| `validationMode` | `"onBlur" \| "onChange" \| "onSubmit"` | `'onSubmit'` | Determines when the field should be validated. This takes precedence over the `validationMode` prop on `<Form>`. - `onSubmit`: triggers validation when the form is submitted, and re-validates on change after submission. - `onBlur`: triggers validation when the control loses focus. - `onChange`: triggers validation on every change to the control value. |

### `Field.Label`

The field's label, styled like Label. It's tied to the control in the
same Field, and dimmed when the Field is disabled.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string \| ((state: FieldLabelState) => string)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `nativeLabel` | `boolean` | `true` | Whether the component renders a native `<label>` element when replacing it via the `render` prop. Set to `false` if the rendered element is not a label (for example, `<div>`). This is useful to avoid inheriting label behaviors on `<button>` controls (such as `<Select.Trigger>` and `<Combobox.Trigger>`), including avoiding `:hover` on the button when hovering the label, and preventing clicks on the label from firing on the button. |
| `render` | `ReactElement<unknown, string \| JSXElementConstructor<any>> \| ComponentRenderFn<HTMLProps, FieldLabelState>` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |
| `style` | `CSSProperties \| ((state: FieldLabelState) => CSSProperties)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |

### `Field.Description`

A hint about the field, in small muted text like `<Text size="sm"
tone="muted">`. The control is described by it (`aria-describedby`).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string \| ((state: FieldDescriptionState) => string)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `render` | `ReactElement<unknown, string \| JSXElementConstructor<any>> \| ComponentRenderFn<HTMLProps, FieldDescriptionState>` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |
| `style` | `CSSProperties \| ((state: FieldDescriptionState) => CSSProperties)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |

### `Field.Error`

The error message, in small destructive text. It shows while the field
is invalid (for one `match`ing validity state, or any), and the control
is described by it.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string \| ((state: FieldErrorState) => string)` |  | CSS class applied to the element, or a function that returns a class based on the component's state. |
| `match` | `boolean \| keyof ValidityState` |  | Determines whether to show the error message according to the field's [ValidityState](https://developer.mozilla.org/en-US/docs/Web/API/ValidityState). Specifying `true` will always show the error message, and lets external libraries control the visibility. |
| `render` | `ReactElement<unknown, string \| JSXElementConstructor<any>> \| ComponentRenderFn<HTMLProps, FieldErrorState>` |  | Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render. |
| `style` | `CSSProperties \| ((state: FieldErrorState) => CSSProperties)` |  | Style applied to the element, or a function that returns a style object based on the component's state. |

<!-- prettier-ignore-end -->
<!-- forge:api:end -->

`Field.Item` takes the same `className`, `style` and `render` as the other parts. `Field.Validity` renders its `children` function with the field's validity (`{ validity, errors, error, value, initialValue }`) and has no element of its own. Also exported: `FieldRootProps`, `FieldLabelProps`, `FieldDescriptionProps`, `FieldErrorProps`, `FieldItemProps`, `FieldValidityProps`, their `…State` types and `FieldAnimation`.

## Usage

```tsx
import { Field, Input } from '@victorolorunfemi/forge-ui/react';
// or, for the smallest import: '@victorolorunfemi/forge-ui/react/field'

<Field.Root>
  <Field.Label>Email</Field.Label>
  <Input name="email" type="email" required />
  <Field.Description>We send receipts to this address.</Field.Description>
  <Field.Error match="valueMissing">Enter your email.</Field.Error>
  <Field.Error match="typeMismatch">
    That doesn't look like an email.
  </Field.Error>
</Field.Root>;
```

Custom validation, checked as people type:

```tsx
<Field.Root
  validationMode="onChange"
  validate={(v) => (v === 'admin' ? 'Taken.' : null)}
>
  <Field.Label>Username</Field.Label>
  <Input name="username" />
  <Field.Error />
</Field.Root>
```

## Composition

- `Field.Root` is a column (`<div class="forge-field">`) with `--forge-field-gap` between the parts; space Fields apart with the layout (`<Flex render={<form />} direction="column" gap="lg">`). It takes `name`, `disabled`, `invalid`, `validate`, `validationMode` (`onSubmit` by default, `onBlur`, `onChange`) and `validationDebounceTime`.
- `Field.Label` is a `<label>` styled like `Label`. `Field.Description` is a `<p>` styled like `<Text size="sm" tone="muted">`. `Field.Error` is small destructive text, shown only while the field is invalid; with `match` it shows for one validity state (`valueMissing`, `typeMismatch`, `tooShort`, `customError`, …), without it for any error.
- An empty required field shows no error until the field is touched (blurred) or the form is submitted, so people aren't told off before they start.
- `disabled` on Root disables the control and dims every part. `Field.Item` is one option in a checkbox or radio group: a row of the control and its label.

## Accessibility

- The control's name comes from `Field.Label`; `Field.Description` and the current `Field.Error` are linked with `aria-describedby`. Don't add your own ids for them.
- Invalid controls get `aria-invalid`, so their border and focus ring turn destructive.
- Write errors that say how to fix the problem ("Enter your email"), and say "(optional)" or "(required)" in the label rather than relying on an asterisk.

## Animations

`animation` on `Field.Root` is the error's entrance as it appears: `fade-in` or `slide-down`. Under `prefers-reduced-motion: reduce` it becomes a short fade, with no movement.

## Tokens used

- `--forge-field-gap`, `--forge-field-item-gap` (`--forge-space-2`): between the parts, and between an option and its label
- Label's and Text's tokens; `--forge-destructive` (error), `--forge-opacity-disabled`, `--forge-entrance-offset` (slide-down)

## Do and don't

- Do give every control in a form a Field, and show one message per problem with `match`.
- Don't put two controls in one `Field.Root` (use `Field.Item` for options in a group), or a placeholder instead of a label.
