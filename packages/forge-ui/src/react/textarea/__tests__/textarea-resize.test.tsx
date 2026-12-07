import { TEXTAREA_RESIZES } from '../constants.ts';
import { renderTextarea } from './textarea.mock.tsx';

describe('textarea resize', () => {
  it.each(TEXTAREA_RESIZES)('renders data-resize="%s"', (resize) => {
    const { textarea } = renderTextarea({ resize });

    expect(textarea().dataset['resize']).toBe(resize);
  });

  it('takes rows', () => {
    const { textarea } = renderTextarea({ rows: 6 });

    expect(textarea().getAttribute('rows')).toBe('6');
  });

  it('gives the CSS the rows for its minimum height when it grows with the text', () => {
    const { textarea } = renderTextarea({ resize: 'auto', rows: 4 });

    expect(textarea().style.getPropertyValue('--forge-textarea-rows')).toBe(
      '4',
    );
  });

  it('sets no rows variable when it does not grow', () => {
    const { textarea } = renderTextarea({ resize: 'none', rows: 4 });

    expect(textarea().style.getPropertyValue('--forge-textarea-rows')).toBe('');
  });
});
