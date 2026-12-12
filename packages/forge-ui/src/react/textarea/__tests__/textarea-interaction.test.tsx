import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { vi } from 'vitest';

import { Textarea } from '../textarea.tsx';
import { renderTextarea } from './textarea.mock.tsx';

describe('textarea interaction', () => {
  it('takes several lines, and Enter adds a line instead of submitting', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn((event: FormEvent) => event.preventDefault());
    render(
      <form onSubmit={onSubmit}>
        <Textarea aria-label="Message" />
      </form>,
    );
    const textarea = screen.getByRole<HTMLTextAreaElement>('textbox');

    await user.type(textarea, 'Hello{Enter}there');

    expect(textarea.value).toBe('Hello\nthere');
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('starts from defaultValue, and reports changes with onValueChange and onChange', async () => {
    const onValueChange = vi.fn();
    const onChange = vi.fn();
    const { user, textarea } = renderTextarea({
      defaultValue: 'Hi',
      onValueChange,
      onChange,
    });

    await user.type(textarea(), '!');

    expect(textarea().value).toBe('Hi!');
    expect(onValueChange).toHaveBeenLastCalledWith('Hi!', expect.anything());
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange.mock.calls[0]?.[0].target).toBe(textarea());
  });

  it('shows the value it is given when controlled', async () => {
    const user = userEvent.setup();
    function Controlled() {
      const [value, setValue] = useState('');

      return (
        <Textarea
          aria-label="Message"
          value={value}
          onValueChange={(next) => setValue(next.toUpperCase())}
        />
      );
    }
    render(<Controlled />);
    const textarea = screen.getByRole<HTMLTextAreaElement>('textbox');

    await user.type(textarea, 'ab');

    expect(textarea.value).toBe('AB');
  });

  it('passes native textarea props through', () => {
    const { textarea } = renderTextarea({
      name: 'message',
      maxLength: 280,
      placeholder: 'Write a message',
      wrap: 'hard',
      cols: 40,
    });

    expect(textarea().name).toBe('message');
    expect(textarea().maxLength).toBe(280);
    expect(textarea().placeholder).toBe('Write a message');
    expect(textarea().getAttribute('wrap')).toBe('hard');
    expect(textarea().getAttribute('cols')).toBe('40');
  });
});
