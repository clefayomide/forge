import { screen } from '@testing-library/react';

import { chooseFiles, file, renderDropzone } from './upload-dropzone.mock.tsx';

describe('upload dropzone labels', () => {
  it('translates the prompt, remove buttons, sizes and messages', () => {
    const { area, input, root, status } = renderDropzone({
      multiple: true,
      maxSize: 10,
      labels: {
        promptMultiple: 'Déposez vos fichiers ici',
        remove: (name) => `Retirer ${name}`,
        fileSize: (bytes) => `${bytes} octets`,
        rejected: () => 'Fichier refusé.',
      },
    });

    chooseFiles(input(), [file('a.pdf', 'application/pdf', 5)]);
    chooseFiles(input(), [file('big.pdf', 'application/pdf', 50)]);

    expect(area().textContent).toBe('Déposez vos fichiers ici');
    expect(screen.getByRole('button', { name: 'Retirer a.pdf' })).toBeDefined();
    expect(root().textContent).toContain('5 octets');
    expect(status()).toBe('Fichier refusé.');
  });
});
