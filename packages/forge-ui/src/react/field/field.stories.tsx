import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';

import { Flex } from '../flex/index.ts';
import { Input } from '../input/index.ts';
import { Textarea } from '../textarea/index.ts';

import { FIELD_ANIMATIONS } from './constants.ts';
import { Field } from './index.ts';

const usage = `
Groups a form control with its label, description and error, and validates it. Built on Base UI's Field.

- **Parts:** \`Field.Root\`, \`Field.Label\`, \`Field.Description\`, \`Field.Error\`, \`Field.Item\` (one option in a checkbox or radio group) and \`Field.Validity\` (custom messages). Put an Input, Textarea, PasswordInput or Upload inside \`Field.Root\` directly.
- **Accessibility:** the label names the control and the description and current error describe it (\`aria-describedby\`), with no ids to wire. Invalid controls get \`aria-invalid\`.
- **Validation:** native constraints (\`required\`, \`type\`, \`minLength\`, …) or \`validate\`; \`validationMode\` says when (\`onSubmit\`, \`onBlur\`, \`onChange\`). \`Field.Error match="valueMissing"\` shows one message per problem.
- **Do** use Field around every labelled control in a form.
- **Don't** add your own \`aria-describedby\` for the description or error; Field links them.
`;

const meta = {
  title: 'Components/Field',
  component: Field.Root,
  argTypes: {
    animation: { control: 'inline-radio', options: FIELD_ANIMATIONS },
    disabled: { control: 'boolean' },
    validationMode: {
      control: 'inline-radio',
      options: ['onSubmit', 'onBlur', 'onChange'],
    },
  },
  args: { validationMode: 'onChange' },
  parameters: { docs: { description: { component: usage } } },
} satisfies Meta<typeof Field.Root>;

export default meta;

type Story = StoryObj<typeof meta>;

/** A label, a control and a description. */
export const Default: Story = {
  render: (args) => (
    <Field.Root {...args}>
      <Field.Label>Email</Field.Label>
      <Input type="email" placeholder="you@example.com" />
      <Field.Description>We send receipts to this address.</Field.Description>
    </Field.Root>
  ),
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByLabelText('Email');

    await expect(input.getAttribute('aria-describedby')).not.toBeNull();
  },
};

/** An error for each problem: type a few letters, then clear them. */
export const Errors: Story = {
  render: (args) => (
    <Field.Root {...args}>
      <Field.Label>Email</Field.Label>
      <Input required type="email" placeholder="you@example.com" />
      <Field.Error match="valueMissing">Enter your email.</Field.Error>
      <Field.Error match="typeMismatch">
        That doesn't look like an email.
      </Field.Error>
    </Field.Root>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.type(canvas.getByLabelText('Email'), 'ada');
    await expect(
      canvas.getByText("That doesn't look like an email."),
    ).toBeDefined();
  },
};

/** The label, control and description dimmed together. */
export const Disabled: Story = {
  args: { disabled: true },
  render: (args) => (
    <Field.Root {...args}>
      <Field.Label>Company</Field.Label>
      <Input defaultValue="Acme" />
      <Field.Description>Ask an admin to change it.</Field.Description>
    </Field.Root>
  ),
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).getByLabelText('Company'),
    ).toBeDisabled();
  },
};

/** A Textarea with a length limit, checked when it loses focus. */
export const WithTextarea: Story = {
  args: { validationMode: 'onBlur' },
  render: (args) => (
    <Field.Root {...args}>
      <Field.Label>Bio</Field.Label>
      <Textarea resize="auto" rows={2} minLength={20} />
      <Field.Description>At least 20 characters.</Field.Description>
      <Field.Error match="tooShort">A little more, please.</Field.Error>
    </Field.Root>
  ),
};

/** Several fields in a form: the gap inside a Field is smaller than between them. */
export const Form: Story = {
  render: (args) => (
    <Flex render={<form />} direction="column" gap="lg">
      <Field.Root {...args}>
        <Field.Label>Name</Field.Label>
        <Input required autoComplete="name" />
      </Field.Root>
      <Field.Root {...args}>
        <Field.Label>Email</Field.Label>
        <Input required type="email" autoComplete="email" />
        <Field.Error>Enter a valid email.</Field.Error>
      </Field.Root>
      <Field.Root {...args}>
        <Field.Label>Message</Field.Label>
        <Textarea rows={4} />
      </Field.Root>
    </Flex>
  ),
};

/** The error's entrance: type a few letters in each field to show it. */
export const Animations: Story = {
  render: (args) => (
    <Flex direction="column" gap="lg">
      {FIELD_ANIMATIONS.map((animation) => (
        <Field.Root key={animation} {...args} animation={animation}>
          <Field.Label>{animation}</Field.Label>
          <Input type="email" />
          <Field.Error>Enter a valid email.</Field.Error>
        </Field.Root>
      ))}
    </Flex>
  ),
  play: async ({ canvasElement }) => {
    const roots = [...canvasElement.querySelectorAll('.forge-field')];

    await expect(
      roots.map((root) => (root as HTMLElement).dataset['animation'] ?? 'none'),
    ).toEqual([...FIELD_ANIMATIONS]);
  },
};
