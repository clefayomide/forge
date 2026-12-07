import { renderDropzone } from './upload-dropzone.mock.tsx';

describe('upload dropzone defaults', () => {
  it('renders a file input, named by its label', () => {
    const { input } = renderDropzone();

    expect(input().type).toBe('file');
    expect(input().className).toBe('forge-upload-input');
  });

  it('renders a drop area hidden from screen readers, with the prompt', () => {
    const { area } = renderDropzone();

    expect(area().getAttribute('aria-hidden')).toBe('true');
    expect(area().textContent).toBe('Drop a file here, or click to browse');
  });

  it('says "files" with multiple', () => {
    const { area } = renderDropzone({ multiple: true });

    expect(area().textContent).toBe('Drop files here, or click to browse');
  });

  it('shows no list until a file is chosen, and an empty status', () => {
    const { root, status } = renderDropzone();

    expect(root().querySelector('.forge-upload-list')).toBeNull();
    expect(status()).toBe('');
  });

  it('is md and not animated by default', () => {
    const { root } = renderDropzone();

    expect(root().dataset['size']).toBe('md');
    expect(root().hasAttribute('data-animation')).toBe(false);
  });
});
