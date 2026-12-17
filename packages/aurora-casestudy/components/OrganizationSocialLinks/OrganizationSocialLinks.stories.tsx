import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from '../../.storybook/test';
import { SOCIAL_LINKS } from '../../.storybook/fixtures';
import OrganizationSocialLinks from './OrganizationSocialLinks';

/** The networks an organization is on, from its `social_links`. */
const meta = {
  title: 'Components/OrganizationSocialLinks',
  component: OrganizationSocialLinks,
  tags: ['autodocs'],
  args: { content: { social_links: SOCIAL_LINKS } },
} satisfies Meta<typeof OrganizationSocialLinks>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('navigation', { name: 'Social networks' }),
    ).toBeInTheDocument();
    await expect(canvas.getAllByRole('link')).toHaveLength(3);
  },
};
