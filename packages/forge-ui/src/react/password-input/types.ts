import type { InputProps } from '../input/index.ts';

/** Text for the show-password button, for translation. */
export interface PasswordInputLabels {
  /**
   * The button's name, such as "Show password". It stays the same while the
   * password is shown; `aria-pressed` tells screen readers it is on.
   */
  show: string;
}

export interface PasswordInputProps extends Omit<InputProps, 'type'> {
  /**
   * Whether the password is shown as plain text. Use with `onVisibleChange`
   * when controlled.
   */
  visible?: boolean | undefined;
  /**
   * Whether the password starts out shown, when uncontrolled.
   * @default false
   */
  defaultVisible?: boolean | undefined;
  /**
   * Called when the show-password button is pressed, and with `false` when
   * the form is submitted.
   */
  onVisibleChange?: ((visible: boolean) => void) | undefined;
  /**
   * The show-password button's name, for translation. Defaults to English.
   */
  labels?: Partial<PasswordInputLabels> | undefined;
}
