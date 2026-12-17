import type { Meta, StoryObj } from '@storybook/react-vite';
import IndustryInfo from './IndustryInfo';

/** The industry of an organization or a case study. */
const meta = {
  title: 'Components/Info boxes/IndustryInfo',
  component: IndustryInfo,
  tags: ['autodocs'],
  args: { content: { industry: { token: 'ngo', title: 'Non-profit' } } },
} satisfies Meta<typeof IndustryInfo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
