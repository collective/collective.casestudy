import type { Meta, StoryObj } from '@storybook/react-vite';
import { ORGANIZATION } from '../../.storybook/fixtures';
import AddressInfo from './AddressInfo';

/** The address of an organization, line by line. */
const meta = {
  title: 'Components/Info boxes/AddressInfo',
  component: AddressInfo,
  tags: ['autodocs'],
  args: { content: ORGANIZATION },
} satisfies Meta<typeof AddressInfo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Only the city and the country. */
export const Partial: Story = {
  args: {
    content: { city: 'Bonn', country: { token: 'DE', title: 'Germany' } },
  },
};
