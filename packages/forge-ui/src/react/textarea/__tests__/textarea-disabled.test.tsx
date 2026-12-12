import { renderTextarea } from './textarea.mock.tsx';

describe('textarea disabled', () => {
  it('accepts typing while enabled (so the next tests are meaningful)', async () => {
    const { user, textarea } = renderTextarea();

    await user.type(textarea(), 'a');

    expect(textarea().value).toBe('a');
  });

  it('ignores typing and is marked disabled', async () => {
    const { user, textarea } = renderTextarea({ disabled: true });

    await user.type(textarea(), 'a');

    expect(textarea().value).toBe('');
    expect(textarea().disabled).toBe(true);
    expect(textarea().hasAttribute('data-disabled')).toBe(true);
  });

  it('stays focusable but unchanged when readOnly', async () => {
    const { user, textarea } = renderTextarea({
      readOnly: true,
      defaultValue: 'Fixed',
    });

    await user.click(textarea());
    await user.keyboard('x');

    expect(document.activeElement).toBe(textarea());
    expect(textarea().value).toBe('Fixed');
  });
});
