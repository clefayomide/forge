/** Result of merging the managed section into a rules file. */
export type SectionResult =
  | {
      readonly kind: 'created' | 'updated' | 'unchanged';
      readonly text: string;
    }
  | { readonly kind: 'skipped'; readonly reason: string };
