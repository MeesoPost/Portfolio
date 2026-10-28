import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { Button, SecondaryButton } from './Button';

const meta = {
  title: 'Components/Button',
  component: Button,
  parameters: { layout: 'centered' },
  args: { children: 'Get in touch', onClick: fn() },
  argTypes: {
    variant: { control: 'radio', options: ['primary', 'secondary'] },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = { args: { variant: 'primary' } };

export const Secondary: Story = { args: { variant: 'secondary' } };

export const Disabled: Story = { args: { disabled: true } };

export const WithNavigation: Story = {
  args: { to: '/contact', children: 'Ga naar contact' },
};

export const SecondaryShortcut: Story = {
  render: (args) => <SecondaryButton {...args} />,
};
