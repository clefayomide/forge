---
name: forge-upload-avatar
description: Use when adding a profile photo, avatar or logo upload in an app that uses Forge UI - choosing, previewing, changing or removing one image, a round or square image preview, limiting the image size or type, dropping an image, translating its buttons, or an image field inside a Base UI Field.
---

# UploadAvatar

One image, such as a profile photo or a logo: a round or square preview of the chosen image, a button to choose or change it, and one to remove it. Dropping an image on the preview chooses it too. A native `<input type="file">` underneath does the real work.

## When to use it

- Use it for one image: a profile photo, a team or company logo.
- Use `UploadGallery` for several images, and `Upload` or `UploadDropzone` for other files.

## Tier

Simple: one field, no parts. `<UploadAvatar id="photo" name="photo" />`.

## API

<!-- forge:api:start UploadAvatar -->
<!-- Generated from the component types by `pnpm nx run forge-ui-skills:generate-api`. Do not edit. -->
<!-- prettier-ignore-start -->

### `UploadAvatar`

One image, such as a profile photo or a logo: a round or square preview
of the chosen image, a button to choose or change it, and one to remove
it. Drop an image on the preview to choose it too. A native file input
underneath keeps forms, `required` and Base UI's Field working; it takes
the focus, the ref and the other props.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `accept` | `string` | `image/*` | The file types accepted. |
| `animation` | `"none" \| "fade-in" \| "slide-up"` | `none` | Opt-in motion for files as they appear: `fade-in` or `slide-up`. Under `prefers-reduced-motion`, a short fade without movement. |
| `className` | `string` |  | Classes for the root. Other props, and the ref, go to the file input. |
| `labels` | `Partial<UploadAvatarLabels>` |  | The buttons' text, for translation. Defaults to English. |
| `maxSize` | `number` |  | The largest file accepted, in bytes. Larger files aren't added and are reported to `onReject`. |
| `onFilesChange` | `((files: File[]) => void)` |  | Called with the chosen files whenever they change: added, removed, or cleared by a form reset. |
| `onReject` | `((rejections: UploadRejection[]) => void)` |  | Called with the files that weren't added (wrong type, too large, or over the limit). A short message is also shown and announced. |
| `shape` | `"circle" \| "square"` | `circle` | The preview's shape: `circle` for people, `square` for logos. |
| `size` | `"sm" \| "md" \| "lg"` | `md` | Height of the controls, matching Button and Input. |
| `style` | `CSSProperties` |  | Styles for the root. |

<!-- prettier-ignore-end -->
<!-- forge:api:end -->

It also takes the file input's props (`name`, `required`, `disabled`, `id`, `form`, `capture`, `onChange`, `aria-*`, …) except `multiple`: it always holds one image. Also exported: the types `UploadAvatarProps`, `UploadAvatarLabels` and `UploadAvatarShape`, and the icon `ImageIcon`.

## Usage

```tsx
import { Flex, Label, UploadAvatar } from '@victorolorunfemi/forge-ui/react';
// or, for the smallest import: '@victorolorunfemi/forge-ui/react/upload-avatar'

<Flex direction="column" gap="xs">
  <Label htmlFor="photo">Profile photo</Label>
  <UploadAvatar id="photo" name="photo" maxSize={2_000_000} />
</Flex>;
```

A square logo, translated:

```tsx
<UploadAvatar
  aria-label="Logo"
  shape="square"
  accept="image/png,image/svg+xml"
  labels={{
    choose: 'Téléverser le logo',
    change: 'Changer',
    remove: 'Retirer',
  }}
/>
```

## Composition

- It renders a Forge `Flex` row (`<div class="forge-flex forge-upload-root forge-upload-avatar">`): the hidden input, the preview, the buttons and the message for rejected files. `className` and `style` go to the root; `ref` and every other prop go to the `<input>`.
- The preview uses an object URL, freed when the image changes or the component unmounts. It isn't uploaded anywhere; read the file with `onFilesChange` or from the form.
- `accept` defaults to `image/*`. A file of another type, or larger than `maxSize`, isn't taken: `onReject` reports it and a message says why. The current image stays.
- `size` sets the preview (48, 64 or 80px) and the buttons' size.

## Accessibility

- Label it like any Input: `Label` with `htmlFor`, `Field.Label`, or `aria-label`.
- The input is the control: it takes Tab, Enter or Space opens the chooser, and it's announced as a file upload with the chosen file's name. The preview and the Choose/Change button are hidden from screen readers and Tab; they only forward clicks.
- Remove is a real button. After it, focus returns to the input.
- The input's focus ring and invalid border show on the Choose/Change button. In forced colours, where colour is lost, the invalid border is thicker, and the preview's border thickens while an image is over it.
- The rejected message is a polite live region, so it's announced.

## Animations

`animation` is the image's entrance when one is chosen: `fade-in` or `slide-up`. Under `prefers-reduced-motion: reduce` it becomes a short fade, with no movement.

## Tokens used

- `--forge-upload-avatar-size-sm|md|lg` (3, 4, 5rem): the preview's size
- `--forge-muted` and `--forge-muted-foreground` (empty preview), `--forge-border`, `--forge-radius` (square shape), `--forge-ring` and `--forge-accent` (drag-over), `--forge-destructive` (invalid, rejected message)

## Do and don't

- Do add `.heic` to `accept` if you take iPhone photos (`image/*,.heic`): browsers often give HEIC files no type, so `image/*` alone rejects them.
- Do set `maxSize`, and resize or crop images on the server.
- Do use `shape="square"` for logos, which are rarely round.
- Don't use it for several images; use UploadGallery.
- Don't show the image again next to it; the preview is the image.
