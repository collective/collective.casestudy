import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from '../../.storybook/test';
import VerifiedBadge from './VerifiedBadge';

/**
 * The badge of a verified provider. `--verified-badge-fill` and
 * `--verified-badge-stroke` set its colours.
 */
const meta = {
  title: 'Components/VerifiedBadge',
  component: VerifiedBadge,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <span style={{ fontSize: 48 }}>
        <Story />
      </span>
    ),
  ],
} satisfies Meta<typeof VerifiedBadge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('img', { name: 'Verified provider' }),
    ).toBeInTheDocument();
  },
};
