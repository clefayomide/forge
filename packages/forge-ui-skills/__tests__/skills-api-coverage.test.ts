import { defaultOptions, generate } from '../tooling/generate-api/index.ts';

describe('skills API coverage', () => {
  it('document every /react export and match the generated API', () => {
    const result = generate(defaultOptions(true));

    expect(result.undocumented, 'exports without a skill').toEqual([]);
    expect(
      result.changed,
      'out of date: run pnpm nx run forge-ui-skills:generate-api',
    ).toEqual([]);
  });
});
