import { Description, Error, Item, Label, Root, Validity } from './parts.ts';

/**
 * A form field: `Field.Root` groups a control with `Field.Label`,
 * `Field.Description` and `Field.Error`; `Field.Item` is one option in a
 * group; `Field.Validity` renders custom messages. A plain object rather
 * than `export * as`, which the build turns into a runtime helper.
 */
export const Field = { Root, Label, Description, Error, Item, Validity };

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
} from './types.ts';
