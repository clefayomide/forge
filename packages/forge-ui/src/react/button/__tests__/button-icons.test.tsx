import { render, screen } from '@testing-library/react';

import { AddIcon, NextIcon } from '../../../icons/index.ts';

import { Button } from '../button.tsx';

describe('button icons', () => {
  it('renders startIcon before the label and marks the button', () => {
    render(<Button startIcon={<AddIcon />}>New project</Button>);
    const button = screen.getByRole('button', { name: 'New project' });

    expect(button.firstElementChild?.getAttribute('data-icon')).toBe('Add');
    expect(button.lastChild?.textContent).toBe('New project');
    expect(button.hasAttribute('data-start-icon')).toBe(true);
    expect(button.hasAttribute('data-end-icon')).toBe(false);
  });

  it('renders endIcon after the label and marks the button', () => {
    render(<Button endIcon={<NextIcon />}>Continue</Button>);
    const button = screen.getByRole('button', { name: 'Continue' });

    expect(button.firstChild?.textContent).toBe('Continue');
    expect(button.lastElementChild?.getAttribute('data-icon')).toBe('Next');
    expect(button.hasAttribute('data-end-icon')).toBe(true);
    expect(button.hasAttribute('data-start-icon')).toBe(false);
  });

  it('renders both icons around the label with no wrapper element', () => {
    render(
      <Button startIcon={<AddIcon />} endIcon={<NextIcon />}>
        Add and continue
      </Button>,
    );
    const button = screen.getByRole('button', { name: 'Add and continue' });

    expect([...button.childNodes].map((node) => node.nodeName)).toEqual([
      'svg',
      '#text',
      'svg',
    ]);
  });

  it('ignores empty icon values', () => {
    render(
      <Button startIcon={null} endIcon={false}>
        Save
      </Button>,
    );
    const button = screen.getByRole('button', { name: 'Save' });

    expect(button.hasAttribute('data-start-icon')).toBe(false);
    expect(button.hasAttribute('data-end-icon')).toBe(false);
    expect(button.childNodes).toHaveLength(1);
  });
});
