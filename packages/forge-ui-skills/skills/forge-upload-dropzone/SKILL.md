---
name: forge-upload-dropzone
description: Use when adding a drag-and-drop file upload area in an app that uses Forge UI - document uploads, CSV or PDF imports, bulk files, a dropzone with a hint about accepted types and size, a file list with sizes and remove buttons, rejected files, translating its text, or a dropzone inside a Base UI Field.
---

# UploadDropzone

A drop area for files: drag files onto it, or click it to open the file chooser. The chosen files are listed under it with an icon, their size and a remove button. A native `<input type="file">` underneath does the real work, so it submits, validates and labels like any file input.

## When to use it

- Use it for document uploads and imports (contracts, statements, CSV exports), where people drag files from their desktop.
- Use `Upload` in a dense form row, `UploadAvatar` for one image and `UploadGallery` for several images.

## Tier

Simple: one field, no parts. `<UploadDropzone id="docs" name="docs" multiple accept=".pdf" description="PDF, up to 5 MB" />`.

## API

<!-- forge:api:start UploadDropzone -->
<!-- Generated from the component types by `pnpm nx run forge-ui-skills:generate-api`. Do not edit. -->
<!-- prettier-ignore-start -->

### `UploadDropzone`

A drop area for files: drag files onto it, or click it to open the file
chooser. The chosen files are listed under it with their size and a
remove button. With `multiple`, each pick or drop adds to the files. A
native file input underneath keeps forms, `required` and Base UI's Field
working; it takes the focus, the ref and the other props.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `animation` | `"none" \| "fade-in" \| "slide-up"` | `none` | Opt-in motion for files as they appear: `fade-in` or `slide-up`. Under `prefers-reduced-motion`, a short fade without movement. |
| `className` | `string` |  | Classes for the root. Other props, and the ref, go to the file input. |
| `description` | `string` |  | A hint under the prompt, such as "PDF or CSV, up to 5 MB". It's also the input's description for screen readers, unless `aria-describedby` is given. |
| `labels` | `Partial<UploadDropzoneLabels>` |  | The drop area's and list's text, for translation. Defaults to English. |
| `maxFiles` | `number` |  | The most files that can be chosen with `multiple`. More are reported to `onReject`. |
| `maxSize` | `number` |  | The largest file accepted, in bytes. Larger files aren't added and are reported to `onReject`. |
| `onFilesChange` | `((files: File[]) => void)` |  | Called with the chosen files whenever they change: added, removed, or cleared by a form reset. |
| `onReject` | `((rejections: UploadRejection[]) => void)` |  | Called with the files that weren't added (wrong type, too large, or over the limit). A short message is also shown and announced. |
| `size` | `"sm" \| "md" \| "lg"` | `md` | Height of the controls, matching Button and Input. |
| `style` | `CSSProperties` |  | Styles for the root. |

<!-- prettier-ignore-end -->
<!-- forge:api:end -->

It also takes the file input's props (`name`, `accept`, `multiple`, `required`, `disabled`, `id`, `form`, `onChange`, `aria-*`, …). Also exported: the types `UploadDropzoneProps` and `UploadDropzoneLabels`, and the icons `UploadIcon` and `FileIcon`.

## Usage

```tsx
import { Flex, Label, UploadDropzone } from '@victorolorunfemi/forge-ui/react';
// or, for the smallest import: '@victorolorunfemi/forge-ui/react/upload-dropzone'

<Flex direction="column" gap="xs">
  <Label htmlFor="statements">Bank statements</Label>
  <UploadDropzone
    id="statements"
    name="statements"
    multiple
    accept=".pdf,.csv"
    maxSize={5_000_000}
    description="PDF or CSV, up to 5 MB"
  />
</Flex>;
```

Inside a Base UI Field (use `Field.Description` there instead of `description`):

```tsx
<Field.Root>
  <Field.Label>Contract</Field.Label>
  <UploadDropzone name="contract" accept=".pdf" required />
  <Field.Description>Signed PDF.</Field.Description>
  <Field.Error match="valueMissing">Add the contract.</Field.Error>
</Field.Root>
```

## Composition

- It renders a Forge `Flex` column (`<div class="forge-flex forge-upload-root forge-upload-dropzone">`): the hidden input, the drop area, the file list (`<ul>`) and the message for rejected files. `className` and `style` go to the root; `ref` and every other prop go to the `<input>`.
- With `multiple`, each pick or drop **adds** to the files (duplicates skipped, `maxFiles` caps them). Without it, a new file replaces the current one.
- Drops skip the browser's `accept` check, so the component checks `accept`, `maxSize` and `maxFiles` itself for drops and picks. Rejected files go to `onReject([{ file, reason }])`, and a message under the list says why.
- Every change is written back to the input and fires `input` and `change`, so `onChange`, `FormData` and Field validation see the full list. A form reset clears it.
- It fills its container's width. `size` sets the area's padding.

## Accessibility

- Label it like any Input: `Label` with `htmlFor`, `Field.Label`, or `aria-label`.
- The input is the control: it takes Tab, Enter or Space opens the chooser, and it's announced as a file upload. The drop area is hidden from screen readers; `description` reaches them as the input's description (`aria-describedby`), unless you pass your own `aria-describedby`.
- The input's focus ring and invalid border show on the drop area. In forced colours, where colour is lost, the invalid border is thicker, and the dashed border turns solid and thicker while files are over it.
- Each file's remove button is named "Remove <file name>"; after a removal, focus moves to the next file, or back to the input.
- The rejected message is a polite live region, so it's announced.

## Animations

`animation` is each file's entrance in the list: `fade-in` or `slide-up`. Under `prefers-reduced-motion: reduce` it becomes a short fade, with no movement.

## Tokens used

- `--forge-upload-dropzone-padding-sm|md|lg` (`--forge-space-4|6|8`): the area's padding per size
- `--forge-upload-dropzone-icon-size` (`--forge-space-6`): the upload icon
- `--forge-input` (dashed border, 3:1 like Input), `--forge-ring` and `--forge-accent` (hover, press and drag-over), `--forge-border` (file rows), `--forge-muted-foreground` (icons, sizes, description), `--forge-destructive` (invalid, rejected message)

## Do and don't

- Do add extensions to `accept` (`.pdf,.csv,text/csv`): browsers give some files no type (CSV files on some Windows setups, HEIC photos), and only an extension matches those.
- Do say what's accepted in `description`, and set `accept` and `maxSize` to match.
- Do check files on the server too; `accept` is only a hint to the browser.
- Don't use it in a dense form row; use Upload.
- Don't add your own drag-and-drop handlers around it; it handles drops itself.
