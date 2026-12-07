import { screen } from '@testing-library/react';

import { chooseFiles, png, renderGallery } from './upload-gallery.mock.tsx';

describe('upload gallery labels', () => {
  it('translates the add tile and the remove buttons', () => {
    const { input, addTile } = renderGallery({
      labels: { add: 'Ajouter', remove: (name) => `Retirer ${name}` },
    });

    chooseFiles(input(), png('a.png'));

    expect(addTile()?.textContent).toBe('Ajouter');
    expect(screen.getByRole('button', { name: 'Retirer a.png' })).toBeDefined();
  });
});
