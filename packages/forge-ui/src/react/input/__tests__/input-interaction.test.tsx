import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { vi } from 'vitest';

import { Input } from '../input.tsx';

describe('input interaction', () => {
  it('takes focus with Tab and accepts typing when uncontrolled', async () => {
    const user = userEvent.setup();
    render(<Input aria-label="Name" defaultValue="Ada" />);
    const input = screen.getByRole<HTMLInputElement>('textbox');

    await user.tab();

    expect(document.activeElement).toBe(input);

    // Tabbing in selects the text, as in a browser; move to the end first.
    await user.keyboard('{End} Lovelace');

    expect(input.value).toBe('Ada Lovelace');
  });

  it('reports each change through onValueChange when controlled', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();

    function Controlled() {
      const [value, setValue] = useState('');

      return (
        <Input
          aria-label="Code"
          value={value}
          onValueChange={(next) => {
            onValueChange(next);
            setValue(next.toUpperCase());
          }}
        />
      );
    }

    render(<Controlled />);

    await user.type(screen.getByRole('textbox'), 'ab');

    expect(onValueChange).toHaveBeenLastCalledWith('Ab');
    expect(screen.getByRole<HTMLInputElement>('textbox').value).toBe('AB');
  });
});
