import { renderDropzone } from './upload-dropzone.mock.tsx';

describe('upload dropzone description', () => {
  it('shows the description and describes the input with it', () => {
    const { input, area } = renderDropzone({ description: 'PDF, up to 5 MB' });
    const id = input().getAttribute('aria-describedby') ?? '';

    expect(area().textContent).toContain('PDF, up to 5 MB');
    expect(document.getElementById(id)?.textContent).toBe('PDF, up to 5 MB');
  });

  it('keeps an aria-describedby given by the caller', () => {
    const { input } = renderDropzone({
      description: 'PDF, up to 5 MB',
      'aria-describedby': 'own-hint',
    });

    expect(input().getAttribute('aria-describedby')).toBe('own-hint');
  });

  it('adds no aria-describedby without a description', () => {
    const { input } = renderDropzone();

    expect(input().hasAttribute('aria-describedby')).toBe(false);
  });
});
