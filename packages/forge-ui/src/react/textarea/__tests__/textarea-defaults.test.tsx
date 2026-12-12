import { renderTextarea } from './textarea.mock.tsx';

describe('textarea defaults', () => {
  it("renders a textarea named by its label, with Input's class", () => {
    const { textarea } = renderTextarea();

    expect(textarea().tagName).toBe('TEXTAREA');
    expect(textarea().className).toBe('forge-input forge-textarea');
    expect(textarea().hasAttribute('type')).toBe(false);
  });

  it('shows 3 rows, resizes vertically and is md', () => {
    const { textarea } = renderTextarea();

    expect(textarea().getAttribute('rows')).toBe('3');
    expect(textarea().dataset['resize']).toBe('vertical');
    expect(textarea().dataset['size']).toBe('md');
  });

  it('is not animated, disabled or invalid, and has no inline style', () => {
    const { textarea } = renderTextarea();

    expect(textarea().hasAttribute('data-animation')).toBe(false);
    expect(textarea().disabled).toBe(false);
    expect(textarea().hasAttribute('aria-invalid')).toBe(false);
    expect(textarea().getAttribute('style')).toBeNull();
  });
});
