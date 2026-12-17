import type { Meta, StoryObj } from '@storybook/react-vite';
import { PROVIDER } from '../../.storybook/fixtures';
import ServicesInfo from './ServicesInfo';

/** The services a provider offers. */
const meta = {
  title: 'Components/Info boxes/ServicesInfo',
  component: ServicesInfo,
  tags: ['autodocs'],
  args: { content: PROVIDER },
} satisfies Meta<typeof ServicesInfo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
