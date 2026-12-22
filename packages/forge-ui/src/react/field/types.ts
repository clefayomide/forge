import type { Field as BaseField } from '@base-ui/react/field';

import type { FIELD_ANIMATIONS } from './constants.ts';

export type FieldAnimation = (typeof FIELD_ANIMATIONS)[number];

export interface FieldRootProps extends Omit<BaseField.Root.Props, 'ref'> {
  /**
   * Opt-in motion for the error message as it appears: `fade-in` or
   * `slide-down`. Under `prefers-reduced-motion`, a short fade without movement.
   * @default 'none'
   */
  animation?: FieldAnimation | undefined;
}

export type FieldRootState = BaseField.Root.State;

export type FieldLabelProps = Omit<BaseField.Label.Props, 'ref'>;

export type FieldLabelState = BaseField.Label.State;

export type FieldDescriptionProps = Omit<BaseField.Description.Props, 'ref'>;

export type FieldDescriptionState = BaseField.Description.State;

export type FieldErrorProps = Omit<BaseField.Error.Props, 'ref'>;

export type FieldErrorState = BaseField.Error.State;

export type FieldItemProps = Omit<BaseField.Item.Props, 'ref'>;

export type FieldItemState = BaseField.Item.State;

export type FieldValidityProps = BaseField.Validity.Props;

export type FieldValidityState = BaseField.Validity.State;
