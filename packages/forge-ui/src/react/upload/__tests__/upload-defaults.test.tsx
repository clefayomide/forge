import { renderUpload } from './upload.mock.tsx';

describe('upload defaults', () => {
  it('renders a file input, named by its label', () => {
    const { input } = renderUpload();

    expect(input().type).toBe('file');
    expect(input().className).toBe('forge-upload-input');
    expect(input().multiple).toBe(false);
  });

  it('renders an outline button that says "Choose file", hidden from screen readers and Tab', () => {
    const { trigger } = renderUpload();

    expect(trigger().textContent).toBe('Choose file');
    expect(trigger().dataset['variant']).toBe('outline');
    expect(trigger().getAttribute('aria-hidden')).toBe('true');
    expect(trigger().tabIndex).toBe(-1);
    expect(trigger().getAttribute('type')).toBe('button');
  });

  it('says "Choose files" with multiple', () => {
    const { trigger, input } = renderUpload({ multiple: true });

    expect(trigger().textContent).toBe('Choose files');
    expect(input().multiple).toBe(true);
  });

  it('says "No file chosen" until a file is chosen, and shows no chips', () => {
    const { root } = renderUpload();

    expect(root().querySelector('.forge-upload-empty')?.textContent).toBe(
      'No file chosen',
    );
    expect(root().querySelector('.forge-upload-chips')).toBeNull();
  });

  it('is md, not disabled and not animated by default', () => {
    const { root, trigger } = renderUpload();

    expect(root().dataset['size']).toBe('md');
    expect(trigger().dataset['size']).toBe('md');
    expect(root().hasAttribute('data-disabled')).toBe(false);
    expect(root().hasAttribute('data-animation')).toBe(false);
  });
});
