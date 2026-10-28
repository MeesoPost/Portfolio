import type { Meta, StoryObj } from '@storybook/react-vite';
import Contact from './Contact';

const meta = {
  title: 'Components/Contact',
  component: Contact,
  parameters: { layout: 'padded' },
} satisfies Meta<typeof Contact>;

export default meta;
type Story = StoryObj<typeof meta>;

// Let op: verzenden gebruikt EmailJS en stuurt dus een echte e-mail.
export const Default: Story = {};
