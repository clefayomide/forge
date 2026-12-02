import { withForgeClass } from '../index.ts';

describe('forge class merging', () => {
  it('returns only the forge class without a className', () => {
    expect(withForgeClass('forge-button', undefined)({})).toBe('forge-button');
  });

  it('appends a string className', () => {
    expect(withForgeClass('forge-button', 'wide')({})).toBe(
      'forge-button wide',
    );
  });

  it('calls a className function with the state', () => {
    const merge = withForgeClass<{ disabled: boolean }>(
      'forge-button',
      (state) => (state.disabled ? 'muted' : undefined),
    );

    expect(merge({ disabled: true })).toBe('forge-button muted');
    expect(merge({ disabled: false })).toBe('forge-button');
  });
});
