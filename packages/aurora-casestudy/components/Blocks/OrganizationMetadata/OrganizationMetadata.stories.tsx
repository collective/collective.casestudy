import type { Meta, StoryObj } from '@storybook/react-vite';
import { ORGANIZATION } from '../../../.storybook/fixtures';
import OrganizationMetadataBody from './OrganizationMetadataBody';

/**
 * The **Organization Metadata** block: the logo of the organization and its
 * contact, country, size, web site and subjects.
 */
const meta = {
  title: 'Blocks/OrganizationMetadata',
  component: OrganizationMetadataBody,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
  args: { content: ORGANIZATION },
} satisfies Meta<typeof OrganizationMetadataBody>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** An organization with a few values only. */
export const Sparse: Story = {
  args: {
    content: {
      '@id': '/organizations/acme',
      '@type': 'Organization',
      title: 'Acme',
      country: { token: 'BR', title: 'Brazil' },
    },
  },
};
