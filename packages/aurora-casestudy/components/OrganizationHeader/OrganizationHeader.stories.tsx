import type { Meta, StoryObj } from '@storybook/react-vite';
import { ORGANIZATION, PROVIDER } from '../../.storybook/fixtures';
import OrganizationHeader from './OrganizationHeader';

/** The top of an organization's page. */
const meta = {
  title: 'Components/OrganizationHeader',
  component: OrganizationHeader,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
  args: { content: ORGANIZATION },
} satisfies Meta<typeof OrganizationHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Organization: Story = {};

export const VerifiedProvider: Story = {
  args: { content: PROVIDER, label: 'Provider', isVerified: true },
};
