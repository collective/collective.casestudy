import type { Meta, StoryObj } from '@storybook/react-vite';
import { PROVIDER } from '../../.storybook/fixtures';
import ProviderInfo from './ProviderInfo';

/** The address, the contact and the services of a provider. */
const meta = {
  title: 'Components/ProviderInfo',
  component: ProviderInfo,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
  args: { content: PROVIDER },
} satisfies Meta<typeof ProviderInfo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
