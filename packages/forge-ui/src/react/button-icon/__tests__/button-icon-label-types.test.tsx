// The accessible name is enforced by the types; typecheck runs this file.
import { CloseIcon } from '../../../icons/index.ts';

import type { ButtonIconProps } from '../types.ts';

describe('button icon label types', () => {
  it('requires aria-label or aria-labelledby', () => {
    const labelled: ButtonIconProps = {
      'aria-label': 'Close',
      children: <CloseIcon />,
    };
    const labelledBy: ButtonIconProps = {
      'aria-labelledby': 'close-label',
      children: <CloseIcon />,
    };
    // @ts-expect-error: an icon button without a label is rejected
    const unlabelled: ButtonIconProps = { children: <CloseIcon /> };
    const textOnly: ButtonIconProps = {
      'aria-label': 'Close',
      // @ts-expect-error: a visible text child is not an icon button
      children: 'Close',
    };

    expect([labelled, labelledBy, unlabelled, textOnly]).toHaveLength(4);
  });
});
