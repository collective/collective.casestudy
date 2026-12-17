import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from '../../.storybook/test';
import { ORGANIZATION } from '../../.storybook/fixtures';
import OrganizationLogo from './OrganizationLogo';

/** The logo of an organization, from its `preview_image_link`. */
const meta = {
  title: 'Components/OrganizationLogo',
  component: OrganizationLogo,
  tags: ['autodocs'],
  args: { content: ORGANIZATION },
} satisfies Meta<typeof OrganizationLogo>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Without a caption, the text alternative names the organization. */
export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('img', { name: 'Logo of Plone Foundation' }),
    ).toBeInTheDocument();
  },
};

export const Small: Story = { args: { size: 'small', align: 'left' } };
