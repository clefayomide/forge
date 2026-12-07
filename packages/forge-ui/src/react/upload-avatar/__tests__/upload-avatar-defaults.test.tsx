import { renderAvatar } from './upload-avatar.mock.tsx';

describe('upload avatar defaults', () => {
  it('renders a single-file input that accepts images', () => {
    const { input } = renderAvatar();

    expect(input().type).toBe('file');
    expect(input().accept).toBe('image/*');
    expect(input().multiple).toBe(false);
  });

  it('shows a placeholder in a round preview, and an "Upload image" button', () => {
    const { root, preview, image, trigger } = renderAvatar();

    expect(root().dataset['shape']).toBe('circle');
    expect(preview().getAttribute('aria-hidden')).toBe('true');
    expect(preview().querySelector('[data-icon="Image"]')).not.toBeNull();
    expect(image()).toBeNull();
    expect(trigger().textContent).toBe('Upload image');
    expect(trigger().getAttribute('aria-hidden')).toBe('true');
    expect(trigger().tabIndex).toBe(-1);
  });

  it('takes a square shape and other accept types', () => {
    const { root, input } = renderAvatar({ shape: 'square', accept: '.svg' });

    expect(root().dataset['shape']).toBe('square');
    expect(input().accept).toBe('.svg');
  });

  it('is md, not disabled and not animated by default', () => {
    const { root } = renderAvatar();

    expect(root().dataset['size']).toBe('md');
    expect(root().hasAttribute('data-disabled')).toBe(false);
    expect(root().hasAttribute('data-animation')).toBe(false);
  });
});
