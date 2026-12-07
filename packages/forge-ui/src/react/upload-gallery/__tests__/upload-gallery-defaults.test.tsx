import { renderGallery } from './upload-gallery.mock.tsx';

describe('upload gallery defaults', () => {
  it('renders a multiple file input that accepts images', () => {
    const { input } = renderGallery();

    expect(input().type).toBe('file');
    expect(input().multiple).toBe(true);
    expect(input().accept).toBe('image/*');
  });

  it('shows only an "Add images" tile, hidden from screen readers', () => {
    const { addTile, thumbnails } = renderGallery();

    expect(thumbnails()).toEqual([]);
    expect(addTile()?.textContent).toBe('Add images');
    expect(addTile()?.closest('li')?.getAttribute('aria-hidden')).toBe('true');
  });

  it('is md, not disabled and not animated by default', () => {
    const { root } = renderGallery();

    expect(root().dataset['size']).toBe('md');
    expect(root().hasAttribute('data-disabled')).toBe(false);
    expect(root().hasAttribute('data-animation')).toBe(false);
  });
});
