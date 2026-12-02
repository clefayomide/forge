/** A `className` prop as Base UI accepts it: a string, or a function of the component state. */
export type ClassNameProp<State> =
  string | ((state: State) => string | undefined) | undefined;
