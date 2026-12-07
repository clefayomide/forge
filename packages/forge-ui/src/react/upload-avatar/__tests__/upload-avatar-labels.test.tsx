import { screen } from '@testing-library/react';

import { chooseFiles, file, renderAvatar } from './upload-avatar.mock.tsx';

describe('upload avatar labels', () => {
  it('translates the buttons', () => {
    const labels = {
      choose: 'Téléverser une image',
      change: 'Changer',
      remove: 'Retirer',
    };
    const { input, trigger } = renderAvatar({ labels });

    expect(trigger().textContent).toBe('Téléverser une image');

    chooseFiles(input(), file('me.png', 'image/png'));

    expect(trigger().textContent).toBe('Changer');
    expect(screen.getByRole('button', { name: 'Retirer' })).toBeDefined();
  });
});
