import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from '../../.storybook/test';
import InfoBox from './InfoBox';

/**
 * The base of every information box: a heading over the values, with a
 * border on top. The boxes of the views and the blocks are built on it.
 */
const meta = {
  title: 'Components/InfoBox',
  component: InfoBox,
  tags: ['autodocs'],
  args: {
    name: 'industry',
    title: 'Industry',
    children: 'Non-profit',
  },
} satisfies Meta<typeof InfoBox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('heading', { name: 'Industry' }),
    ).toBeInTheDocument();
  },
};

/** With `as="ul"`, the values are a list. */
export const AsList: Story = {
  args: {
    name: 'services',
    title: 'Services',
    as: 'ul',
    children: (
      <>
        <li>Development</li>
        <li>Hosting</li>
      </>
    ),
  },
};
