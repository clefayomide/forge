// @vitest-environment node
import {
  flatRules,
  forcedColorProblems,
  mediaRules,
  withoutMedia,
} from '../index.ts';

const css = `
@layer forge {
  .a[data-pressed] { color: red; }
  /* @media (forced-colors: active) { .comment {} } */
  @media (forced-colors: active) {
    .a[data-pressed] { forced-color-adjust: none; background-color: Highlight; }
    .b { border-width: 2px; }
  }
  @media (prefers-contrast: more) {
    .a[data-pressed] { box-shadow: inset 0 0 0 1px var(--forge-border); }
  }
}`;

describe('media detection', () => {
  it('reads the flat rules inside a media block', () => {
    expect(mediaRules(css, 'forced-colors: active')).toEqual([
      {
        selector: '.a[data-pressed]',
        declarations: 'forced-color-adjust: none; background-color: Highlight;',
      },
      { selector: '.b', declarations: 'border-width: 2px;' },
    ]);
    expect(
      mediaRules(css, 'prefers-contrast: more').map((r) => r.selector),
    ).toEqual(['.a[data-pressed]']);
  });

  it('removes a media block and keeps the rest', () => {
    const rest = withoutMedia(css, 'forced-colors: active');

    expect(rest).toContain('color: red');
    expect(rest).toContain('prefers-contrast');
    expect(rest).not.toContain('Highlight');
    expect(rest).not.toContain('.b');
  });

  it('accepts system colours in a rule that opts out of forcing', () => {
    expect(
      forcedColorProblems({
        selector: '.a',
        declarations:
          'forced-color-adjust: none; background-color: Highlight; color: HighlightText; outline-color: Highlight;',
      }),
    ).toEqual([]);
  });

  it('reports system colours the browser would still force', () => {
    expect(
      forcedColorProblems({
        selector: '.a',
        declarations: 'border-color: Highlight;',
      }),
    ).toEqual([
      'border-color: Highlight (forced unless forced-color-adjust: none)',
    ]);
  });

  it('reports token and raw colours', () => {
    expect(
      forcedColorProblems({
        selector: '.a',
        declarations:
          'forced-color-adjust: none; color: var(--forge-ring); fill: red;',
      }),
    ).toEqual([
      'color: var(--forge-ring) (not a system colour)',
      'fill: red (not a system colour)',
    ]);
  });

  it('ignores declarations that set no colour', () => {
    expect(
      forcedColorProblems({
        selector: '.a',
        declarations: 'border-style: solid; border-width: 2px;',
      }),
    ).toEqual([]);
  });

  it('checks colours inside shorthands', () => {
    expect(
      forcedColorProblems({
        selector: '.a',
        declarations:
          'background: var(--forge-accent); border: 2px solid Highlight; outline: 1px solid #000; border-inline-start: 2px solid;',
      }),
    ).toEqual([
      'background: var(--forge-accent) (not a system colour)',
      'border: 2px solid Highlight (forced unless forced-color-adjust: none)',
      'outline: 1px solid #000 (not a system colour)',
    ]);
  });

  it('flattens nested rules with their selectors resolved and media kept', () => {
    const rules = flatRules(`
@layer forge {
  .a, .b {
    color: red;
    &[data-x] { color: blue; }
    .c:not(.d, .e) { color: green; }
  }
  @media (hover: hover) and (forced-colors: none) {
    .a { &:hover { color: black; } }
  }
}`);

    expect(rules).toEqual([
      {
        selector: '.a[data-x], .b[data-x]',
        declarations: 'color: blue;',
        media: [],
      },
      {
        selector: '.a .c:not(.d, .e), .b .c:not(.d, .e)',
        declarations: 'color: green;',
        media: [],
      },
      { selector: '.a, .b', declarations: 'color: red;', media: [] },
      {
        selector: '.a:hover',
        declarations: 'color: black;',
        media: ['(hover: hover) and (forced-colors: none)'],
      },
      {
        selector: '.a',
        declarations: '',
        media: ['(hover: hover) and (forced-colors: none)'],
      },
    ]);
  });
});
