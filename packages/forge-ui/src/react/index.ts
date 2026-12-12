// Public entry for components and hooks. Components are added one review unit at a time.
// Exports are grouped by family: buttons, layout, typography, form controls, theme.

export { Button } from './button/index.ts';
export { ButtonIcon } from './button-icon/index.ts';
export { ButtonLink } from './button-link/index.ts';
export type {
  ButtonAnimation,
  ButtonProps,
  ButtonSize,
  ButtonState,
  ButtonVariant,
} from './button/index.ts';
export type { ButtonIconProps, ButtonIconState } from './button-icon/index.ts';
export type { ButtonLinkProps, ButtonLinkState } from './button-link/index.ts';

export { Flex } from './flex/index.ts';
export { Grid } from './grid/index.ts';
export type {
  FlexAlign,
  FlexDirection,
  FlexJustify,
  FlexProps,
  FlexState,
} from './flex/index.ts';
export type {
  GridAlign,
  GridColumns,
  GridJustify,
  GridProps,
  GridState,
} from './grid/index.ts';

export { Heading } from './heading/index.ts';
export { Text } from './text/index.ts';
export type {
  HeadingAnimation,
  HeadingLevel,
  HeadingProps,
  HeadingSize,
  HeadingState,
} from './heading/index.ts';
export type {
  TextAnimation,
  TextProps,
  TextSize,
  TextState,
  TextTone,
} from './text/index.ts';

export { Field } from './field/index.ts';
export { Input } from './input/index.ts';
export { Label } from './label/index.ts';
export { PasswordInput } from './password-input/index.ts';
export { Textarea } from './textarea/index.ts';
export { Upload } from './upload/index.ts';
export { UploadAvatar } from './upload-avatar/index.ts';
export { UploadDropzone } from './upload-dropzone/index.ts';
export { UploadGallery } from './upload-gallery/index.ts';
export type {
  FieldAnimation,
  FieldDescriptionProps,
  FieldDescriptionState,
  FieldErrorProps,
  FieldErrorState,
  FieldItemProps,
  FieldItemState,
  FieldLabelProps,
  FieldLabelState,
  FieldRootProps,
  FieldRootState,
  FieldValidityProps,
  FieldValidityState,
} from './field/index.ts';
export type {
  InputAnimation,
  InputProps,
  InputSize,
  InputState,
} from './input/index.ts';
export type { LabelAnimation, LabelProps, LabelState } from './label/index.ts';
export type {
  PasswordInputLabels,
  PasswordInputProps,
} from './password-input/index.ts';
export type {
  TextareaAnimation,
  TextareaProps,
  TextareaResize,
  TextareaSize,
  TextareaState,
} from './textarea/index.ts';
export type {
  UploadAnimation,
  UploadLabels,
  UploadProps,
  UploadRejection,
  UploadRejectionReason,
  UploadSize,
} from './upload/index.ts';
export type {
  UploadAvatarLabels,
  UploadAvatarProps,
  UploadAvatarShape,
} from './upload-avatar/index.ts';
export type {
  UploadDropzoneLabels,
  UploadDropzoneProps,
} from './upload-dropzone/index.ts';
export type {
  UploadGalleryLabels,
  UploadGalleryProps,
} from './upload-gallery/index.ts';

export { ModeToggle } from './mode-toggle/index.ts';
export { ThemeProvider, useTheme } from './theme-provider/index.ts';
export type {
  ModeToggleAnimation,
  ModeToggleLabels,
  ModeToggleProps,
  ModeToggleSize,
  ModeToggleState,
} from './mode-toggle/index.ts';
export type {
  ResolvedTheme,
  Theme,
  ThemeConfig,
  ThemeProviderProps,
  UseThemeResult,
} from './theme-provider/index.ts';
