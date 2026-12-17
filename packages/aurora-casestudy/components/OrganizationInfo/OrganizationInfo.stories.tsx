import type { Meta, StoryObj } from '@storybook/react-vite';
import { ORGANIZATION } from '../../.storybook/fixtures';
import OrganizationInfo from './OrganizationInfo';

/** The address and the industry of an organization. */
const meta = {
  title: 'Components/OrganizationInfo',
  component: OrganizationInfo,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
  args: { content: ORGANIZATION },
} satisfies Meta<typeof OrganizationInfo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
