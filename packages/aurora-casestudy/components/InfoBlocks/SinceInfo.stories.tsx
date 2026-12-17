import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from '../../.storybook/test';
import SinceInfo from './SinceInfo';

/**
 * The date a case study started using Plone. The `startFormat` setting
 * shows the year alone, or the whole date in the language of the page.
 */
const meta = {
  title: 'Components/Info boxes/SinceInfo',
  component: SinceInfo,
  tags: ['autodocs'],
  args: { content: { start: '2023-10-01' }, format: 'year' },
} satisfies Meta<typeof SinceInfo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Year: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByText('2023')).toBeInTheDocument();
  },
};

export const WholeDate: Story = {
  args: { format: 'date' },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('October 1, 2023')).toBeInTheDocument();
  },
};
