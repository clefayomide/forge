---
name: forge-upload
description: Use when adding a compact file picker in an app that uses Forge UI - attachments in a form, choosing one or several files with a button, showing the chosen files as removable chips, adding to the files with each pick, limiting file types, size or count, rejected files, a required file, translating its text, or a file field inside a Base UI Field.
---

# Upload

A compact file picker: an outline Button that opens the file chooser, and the chosen files as chips, each with a remove button. A native `<input type="file">` underneath does the real work, so it submits, validates and labels like any file input.

## When to use it

- Use it for attachments in a dense form: a support ticket, an expense line, a resume.
- Use `UploadDropzone` for drag and drop and larger document uploads, `UploadAvatar` for one image (a profile photo, a logo), and `UploadGallery` for several images.
- Use `Input type="file"` only when you want the browser's own picker look.

## Tier

Simple: one field, no parts. `<Upload id="resume" name="resume" accept=".pdf" />`.

## API

<!-- forge:api:start Upload -->
<!-- Generated from the component types by `pnpm nx run forge-ui-skills:generate-api`. Do not edit. -->
<!-- prettier-ignore-start -->

### `Upload`

A compact file picker: a button that opens the file chooser, and the
chosen files as chips with a remove button each. With `multiple`, each
pick adds to the files. A native file input underneath keeps forms,
`accept`, `required` and Base UI's Field working; it takes the focus,
the ref and the other props.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `animation` | `"none" \| "fade-in" \| "slide-up"` | `none` | Opt-in motion for files as they appear: `fade-in` or `slide-up`. Under `prefers-reduced-motion`, a short fade without movement. |
| `className` | `string` |  | Classes for the root. Other props, and the ref, go to the file input. |
| `labels` | `Partial<UploadLabels>` |  | The button's and chips' text, for translation. Defaults to English. |
| `maxChips` | `number` | `3` | How many file chips show; the rest are summed up as "+N more". |
| `maxFiles` | `number` |  | The most files that can be chosen with `multiple`. More are reported to `onReject`. |
| `maxSize` | `number` |  | The largest file accepted, in bytes. Larger files aren't added and are reported to `onReject`. |
| `onFilesChange` | `((files: File[]) => void)` |  | Called with the chosen files whenever they change: added, removed, or cleared by a form reset. |
| `onReject` | `((rejections: UploadRejection[]) => void)` |  | Called with the files that weren't added (wrong type, too large, or over the limit). A short message is also shown and announced. |
| `size` | `"sm" \| "md" \| "lg"` | `md` | Height of the controls, matching Button and Input. |
| `style` | `CSSProperties` |  | Styles for the root. |

<!-- prettier-ignore-end -->
<!-- forge:api:end -->

It also takes the file input's props (`name`, `accept`, `multiple`, `required`, `disabled`, `id`, `form`, `capture`, `onChange`, `aria-*`, …) and the shared upload props (`maxSize`, `onFilesChange`, `onReject`). Also exported: the types `UploadProps`, `UploadLabels`, `UploadSize`, `UploadAnimation`, `UploadRejection` and `UploadRejectionReason`, and the icon `UploadIcon`.

## Usage

```tsx
import { Flex, Label, Upload } from '@victorolorunfemi/forge-ui/react';
// or, for the smallest import: '@victorolorunfemi/forge-ui/react/upload'

<Flex direction="column" gap="xs">
  <Label htmlFor="resume">Resume</Label>
  <Upload id="resume" name="resume" accept=".pdf" required />
</Flex>;
```

Several files, kept in state, inside a Base UI Field:

```tsx
const [receipts, setReceipts] = useState<File[]>([]);

<Field.Root>
  <Field.Label>Receipts</Field.Label>
  <Upload
    name="receipts"
    accept="image/*"
    multiple
    onFilesChange={setReceipts}
  />
  <Field.Description>PNG or JPG, one per expense.</Field.Description>
</Field.Root>;
```

Translated:

Limits, with the rejected files kept in state:

```tsx
<Upload
  name="attachments"
  multiple
  accept=".pdf,image/*"
  maxSize={5_000_000}
  maxFiles={5}
  onReject={(rejections) => setRejected(rejections)}
/>
```

```tsx
<Upload
  aria-label="Pièces jointes"
  multiple
  labels={{
    choose: 'Choisir un fichier',
    chooseMultiple: 'Choisir des fichiers',
    empty: 'Aucun fichier choisi',
    remove: (name) => `Retirer ${name}`,
    more: (count) => `+${count} autres`,
  }}
/>
```

## Composition

- It renders a Forge `Flex` row (`<div class="forge-flex forge-upload">`) holding the hidden input, the Button and the chips (`<ul>`). `className` and `style` go to that row; `ref` and every other prop go to the `<input>`.
- The chosen files come from the input: read them with `onFilesChange(files)`, `onChange`, or `FormData` on submit. It isn't controlled; you can't set the files from outside.
- With `multiple`, each pick **adds** to the files: duplicates (same name, size and date) are skipped and `maxFiles` caps them. Without it, a new pick replaces the file.
- Files are checked against `accept`, `maxSize` and `maxFiles`. Rejected files aren't added: `onReject([{ file, reason }])` (`'type' | 'size' | 'count'`) reports them, and a message under the row says why (`labels.rejected`).
- Every change is written back to the input, which fires `input` and `change` as choosing files does, so `onChange`, `FormData`, form libraries and Field validation see the full list.
- `maxChips` (3) chips show; the rest are summed up as "+N more".
- A form reset clears the chips. Long file names are cut short; the full name is in the chip's title.
- `size` matches Button's and Input's heights, so it lines up with them in a row.

## Accessibility

- Label it like any Input: `Label` with `htmlFor` (to its `id`), `Field.Label`, or `aria-label`.
- The input is the control: it takes Tab, Enter or Space opens the chooser, and screen readers announce it as a file upload with its label. The Button is hidden from screen readers and Tab; it only forwards clicks.
- The input's focus ring and invalid border show on the Button; in forced colours the invalid border is thicker instead of red.
- Each remove button is named "Remove <file name>". After a removal, focus moves to the next chip, or back to the input when none are left.
- `disabled`, a `<fieldset disabled>` or a disabled Field dims the whole row and stops it.
- The message for rejected files is a polite live region (`role="status"`), so it's announced.
- With `required`, the browser's "choose a file" message points at the Button.

## Animations

`animation` is the chips' entrance as they appear: `fade-in` or `slide-up`. Under `prefers-reduced-motion: reduce` it becomes a short fade, with no movement. The other upload components take the same values.

## Tokens used

- `--forge-upload-chip-height-sm|md|lg` (`--forge-space-6|7|8`): the chips' height per size
- `--forge-upload-chip-max-width` (12rem): where long names are cut short
- `--forge-upload-chip-inset` (`--forge-space-1`): the gap between a chip's remove button and its border
- `--forge-muted`, `--forge-border` (chip), `--forge-muted-foreground` (remove icon and "No file chosen")
- Button's outline variant, `--forge-ring`, `--forge-destructive` (invalid, and the rejected message), `--forge-opacity-disabled`

## Do and don't

- Do add extensions to `accept` (`.pdf,.csv,text/csv`): browsers give some files no type (CSV files on some Windows setups, HEIC photos), and only an extension matches those.
- Do set `accept` to the file types you take, and check them on the server too.
- Do give it a `name`, so the files are submitted with the form.
- Don't set `value` or try to control the files; read them with `onFilesChange`.
- Don't put an extra "Choose file" button next to it; the Button is part of Upload.
