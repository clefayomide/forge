---
name: forge-upload-gallery
description: Use when adding several image uploads in an app that uses Forge UI - product, listing or project photos, a grid of image thumbnails with remove buttons, an add tile, dropping images, a maximum number of images, rejected files, translating its text, or an image gallery field inside a Base UI Field.
---

# UploadGallery

Several images, such as product or listing photos: a grid of thumbnails, each with a remove button, and a tile that adds more. Dropping images anywhere on it adds them too. A native `<input type="file" multiple>` underneath does the real work.

## When to use it

- Use it for several images: product, listing or project photos.
- Use `UploadAvatar` for one image, and `Upload` or `UploadDropzone` for documents.

## Tier

Simple: one field, no parts. `<UploadGallery id="photos" name="photos" maxFiles={8} />`.

## API

<!-- forge:api:start UploadGallery -->
<!-- Generated from the component types by `pnpm nx run forge-ui-skills:generate-api`. Do not edit. -->
<!-- prettier-ignore-start -->

### `UploadGallery`

Several images, such as product or listing photos: a grid of thumbnails,
each with a remove button, and a tile that adds more. Drop images on it
to add them too. A native file input underneath keeps forms, `required`
and Base UI's Field working; it takes the focus, the ref and the other
props.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `accept` | `string` | `image/*` | The file types accepted. |
| `animation` | `"none" \| "fade-in" \| "slide-up"` | `none` | Opt-in motion for files as they appear: `fade-in` or `slide-up`. Under `prefers-reduced-motion`, a short fade without movement. |
| `className` | `string` |  | Classes for the root. Other props, and the ref, go to the file input. |
| `labels` | `Partial<UploadGalleryLabels>` |  | The add tile's and thumbnails' text, for translation. Defaults to English. |
| `maxFiles` | `number` |  | The most images that can be chosen. The add tile is hidden once it's reached, and more are reported to `onReject`. |
| `maxSize` | `number` |  | The largest file accepted, in bytes. Larger files aren't added and are reported to `onReject`. |
| `onFilesChange` | `((files: File[]) => void)` |  | Called with the chosen files whenever they change: added, removed, or cleared by a form reset. |
| `onReject` | `((rejections: UploadRejection[]) => void)` |  | Called with the files that weren't added (wrong type, too large, or over the limit). A short message is also shown and announced. |
| `size` | `"sm" \| "md" \| "lg"` | `md` | Height of the controls, matching Button and Input. |
| `style` | `CSSProperties` |  | Styles for the root. |

<!-- prettier-ignore-end -->
<!-- forge:api:end -->

It also takes the file input's props (`name`, `required`, `disabled`, `id`, `form`, `onChange`, `aria-*`, …) except `multiple`: it always takes several images. Also exported: the types `UploadGalleryProps` and `UploadGalleryLabels`.

## Usage

```tsx
import { Flex, Label, UploadGallery } from '@victorolorunfemi/forge-ui/react';
// or, for the smallest import: '@victorolorunfemi/forge-ui/react/upload-gallery'

<Flex direction="column" gap="xs">
  <Label htmlFor="photos">Listing photos</Label>
  <UploadGallery
    id="photos"
    name="photos"
    maxFiles={8}
    maxSize={5_000_000}
    onFilesChange={setPhotos}
  />
</Flex>;
```

## Composition

- It renders a Forge `Flex` column (`<div class="forge-flex forge-upload-root forge-upload-gallery">`): the hidden input, the thumbnails and add tile (`<ul>`), and the message for rejected files. `className` and `style` go to the root; `ref` and every other prop go to the `<input>`.
- Each pick or drop **adds** images; duplicates are skipped. The add tile hides once `maxFiles` is reached, and more images are rejected.
- `accept` defaults to `image/*`. Files of another type, larger than `maxSize` or over `maxFiles` go to `onReject([{ file, reason }])`, and a message says why.
- Thumbnails use object URLs, freed when the images change or the component unmounts.
- Every change is written back to the input and fires `input` and `change`, so `onChange`, `FormData` and Field validation see the full list. A form reset clears it.
- `size` sets the tiles (64, 80 or 96px). Tiles wrap to the container's width.

## Accessibility

- Label it like any Input: `Label` with `htmlFor`, `Field.Label`, or `aria-label`.
- The input is the control: it takes Tab, and Enter or Space opens the chooser. The add tile is hidden from screen readers and only forwards clicks; the input's focus ring and invalid border show on it. In forced colours the invalid border is thicker, and the tile's dashed border turns solid and thicker while images are over it.
- Each thumbnail is an image named by its file, with a remove button named "Remove <file name>". After a removal, focus moves to the next image, or back to the input.
- The rejected message is a polite live region, so it's announced.

## Animations

`animation` is each thumbnail's entrance: `fade-in` or `slide-up`. Under `prefers-reduced-motion: reduce` it becomes a short fade, with no movement.

## Tokens used

- `--forge-upload-gallery-tile-size-sm|md|lg` (4, 5, 6rem): the tiles' size
- `--forge-upload-gallery-inset` (`--forge-space-1`): the remove button's gap from the corner
- `--forge-input` (the add tile's dashed border), `--forge-ring` and `--forge-accent` (hover, press and drag-over), `--forge-border` and `--forge-muted` (tiles), `--forge-destructive` (invalid, rejected message)

## Do and don't

- Do add `.heic` to `accept` if you take iPhone photos (`image/*,.heic`): browsers often give HEIC files no type, so `image/*` alone rejects them.
- Do set `maxFiles` and `maxSize`.
- Do resize images on the server; thumbnails are the full files, scaled down by the browser.
- Don't use it for one image; use UploadAvatar.
- Don't use it for documents; thumbnails only show images. Use UploadDropzone.
