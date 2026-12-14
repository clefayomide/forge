// @vitest-environment node
import { animationRules, rawMotionValues } from '../index.ts';

describe('motion detection', () => {
  it('splits animation values by the reduced-motion block', () => {
    const css = `
      .a[data-animation='press']:active { transform: scale(0.9); }
      .a[data-animation="lift"] { & .b { color: red; } }
      /* [data-animation='commented'] */
      @media (prefers-reduced-motion: reduce) {
        .a[data-animation='press']:active { transform: none; }
      }
      .a[data-animation='shine'] {}
    `;

    expect(animationRules(css)).toEqual({
      motion: ['lift', 'press', 'shine'],
      reducedMotion: ['press'],
    });
  });

  it('counts a reduced-motion rule only when it stops the movement', () => {
    const css = `
      .a[data-animation='press'] { transform: scale(0.9); }
      .a[data-animation='lift'] { transform: translateY(-1px); }
      .a[data-animation='shine']::after { transform: translateX(100%); }
      @media (prefers-reduced-motion: reduce) {
        .a[data-animation='press'] { transform: scale(0.95); }
        .a[data-animation='lift'] { color: red; transform: none; }
        .a[data-animation='shine']::after { display: none }
      }
    `;

    expect(animationRules(css).reducedMotion).toEqual(['lift', 'shine']);
  });

  it('counts swapping the movement for the shared opacity fade, and no other animation', () => {
    const css = `
      .a[data-animation='slide-up'] { animation: forge-slide-up 1s; }
      .a[data-animation='blur-in'] { animation: forge-blur-in 1s; }
      .a[data-animation='spin'] { animation: spin 1s; }
      .a[data-animation='rise'] { animation: rise 1s; }
      @media (prefers-reduced-motion: reduce) {
        .a[data-animation='slide-up'] { animation: forge-fade-in var(--d) var(--e) both; }
        .a[data-animation='blur-in'] { animation: forge-blur-in var(--d); }
        .a[data-animation='spin'] { animation: forge-fade-inward 1s; }
        .a[data-animation='rise'] { animation: forge-fade-in-up 1s; }
      }
    `;

    expect(animationRules(css).reducedMotion).toEqual(['slide-up']);
  });

  it('flags raw durations and easings in transition and animation declarations', () => {
    expect(
      rawMotionValues(
        '.a { transition: transform 200ms ease-out; animation: spin 1s cubic-bezier(0, 0, 1, 1) infinite; }',
      ),
    ).toEqual(['200ms', 'ease-out', '1s', 'cubic-bezier(']);
  });

  it('allows motion tokens and ignores other properties', () => {
    expect(
      rawMotionValues(
        '.a { transition: transform var(--forge-duration-fast) var(--forge-ease-out); transition-property: transform; background: linear-gradient(red, blue); }',
      ),
    ).toEqual([]);
  });
});
