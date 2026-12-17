import type { Meta, StoryObj } from '@storybook/react-vite';
import { ORGANIZATION } from '../../.storybook/fixtures';
import ContactInfo from './ContactInfo';

/** The contact of a provider: the person, the e-mail and the phone. */
const meta = {
  title: 'Components/Info boxes/ContactInfo',
  component: ContactInfo,
  tags: ['autodocs'],
  args: { content: ORGANIZATION },
} satisfies Meta<typeof ContactInfo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const EmailOnly: Story = {
  args: { content: { contact_email: 'info@example.com' } },
};
