import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from '../../.storybook/test';
import { KITCONCEPT, PLONE_FOUNDATION } from '../../.storybook/fixtures';
import OrganizationLink from './OrganizationLink';

/** A link to an organization, as its logo or its name. */
const meta = {
  title: 'Components/OrganizationLink',
  component: OrganizationLink,
  tags: ['autodocs'],
  args: { item: PLONE_FOUNDATION },
} satisfies Meta<typeof OrganizationLink>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Name: Story = {
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('link', { name: 'Plone Foundation' }),
    ).toHaveAttribute('href', '/organizations/plone-foundation');
  },
};

export const Logo: Story = { args: { showLogo: true } };

/** An organization without a logo shows its name. */
export const LogoMissing: Story = {
  args: { item: KITCONCEPT, showLogo: true },
};
