// @vitest-environment node
import {
  respondsToPress,
  ruleDeclarations,
  ungatedHoverSelectors,
} from '../index.ts';

describe('interaction detection', () => {
  it('flags hover rules outside a hover media block, nested or not', () => {
    const css = `
      @layer forge {
        .a:hover { color: red; }
        .b { &:hover { color: red; } }
        /* .c:hover {} */
        @media (hover: hover) {
          .d:hover { color: red; }
          .e { &:hover:not([data-x]) { color: red; } }
        }
        .f:active { color: red; }
      }
    `;

    expect(ungatedHoverSelectors(css)).toEqual(['.a:hover', '&:hover']);
  });

  it('reads the declarations of a rule without its nested rules', () => {
    const css = `
      .a { color: red; & svg { fill: blue; } touch-action: manipulation; }
      .a .b { color: green; }
      .ab { color: pink; }
    `;

    expect(ruleDeclarations(css, '.a')).toBe(
      'color: red; touch-action: manipulation;',
    );
  });

  it('finds an active rule written flat or nested', () => {
    expect(respondsToPress('.a:active:not([x]) { color: red; }', '.a')).toBe(
      true,
    );
    expect(respondsToPress('.a { &:active { color: red; } }', '.a')).toBe(true);
    expect(respondsToPress('.a { &:hover { color: red; } }', '.a')).toBe(false);
    expect(respondsToPress('.b:active { color: red; }', '.a')).toBe(false);
  });
});
