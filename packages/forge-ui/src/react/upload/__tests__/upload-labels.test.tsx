import { screen } from '@testing-library/react';

import { chooseFiles, file, renderUpload } from './upload.mock.tsx';

const labels = {
  choose: 'Choisir un fichier',
  chooseMultiple: 'Choisir des fichiers',
  empty: 'Aucun fichier choisi',
  remove: (name: string) => `Retirer ${name}`,
  more: (count: number) => `+${count} autres`,
};

describe('upload labels', () => {
  it('translates the button and the empty text', () => {
    const { trigger, root } = renderUpload({ labels });

    expect(trigger().textContent).toBe('Choisir un fichier');
    expect(root().textContent).toContain('Aucun fichier choisi');
  });

  it('translates the multiple button, remove buttons and "+N more"', async () => {
    const { input, trigger, root } = renderUpload({
      labels,
      multiple: true,
      maxChips: 1,
    });

    chooseFiles(input(), [file('a.txt'), file('b.txt')]);

    expect(trigger().textContent).toBe('Choisir des fichiers');
    expect(screen.getByRole('button', { name: 'Retirer a.txt' })).toBeDefined();
    expect(root().querySelector('[data-more]')?.textContent).toBe('+1 autres');
  });

  it('keeps English for the labels not given', () => {
    const { trigger } = renderUpload({ labels: { empty: 'Rien' } });

    expect(trigger().textContent).toBe('Choose file');
  });
});
