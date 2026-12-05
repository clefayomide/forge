import { renderPasswordInput } from './password-input.mock.tsx';

describe('password input labels', () => {
  it('names the button in English by default', () => {
    const { toggle } = renderPasswordInput();

    expect(toggle().getAttribute('aria-label')).toBe('Show password');
  });

  it('uses a translated name from labels', () => {
    const { toggle } = renderPasswordInput({
      labels: { show: 'Afficher le mot de passe' },
    });

    expect(toggle().getAttribute('aria-label')).toBe(
      'Afficher le mot de passe',
    );
  });
});
