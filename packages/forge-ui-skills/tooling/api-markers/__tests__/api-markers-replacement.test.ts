import { replaceBlocks } from '../index.ts';
import { skill } from './api-markers.mock.ts';

describe('API section replacement', () => {
  it('rewrites only the generated section', () => {
    const out = replaceBlocks(skill, (names) => `API for ${names.join(', ')}`);

    expect(out).toContain('Hand-written intro.\n\n<!-- forge:api:start');
    expect(out).toContain('API for Dialog.Root, Dialog.Popup');
    expect(out).not.toContain('stale');
    expect(
      out.endsWith('<!-- forge:api:end -->\n\nHand-written outro.\n'),
    ).toBe(true);
  });

  it('keeps formatters out of the generated section', () => {
    const out = replaceBlocks(skill, () => '| Prop | Type |');

    expect(out).toContain(
      '<!-- prettier-ignore-start -->\n\n| Prop | Type |\n\n<!-- prettier-ignore-end -->\n<!-- forge:api:end -->',
    );
  });

  it('is stable when run twice', () => {
    const render = () => '| Prop | Type |';
    const once = replaceBlocks(skill, render);

    expect(replaceBlocks(once, render)).toBe(once);
  });

  it('leaves a file without markers unchanged', () => {
    expect(replaceBlocks('# Plain\n', () => 'x')).toBe('# Plain\n');
  });
});
