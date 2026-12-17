import type { Meta, StoryObj } from '@storybook/react-vite';
import CountryInfo from './CountryInfo';

/** The country of a case study. */
const meta = {
  title: 'Components/Info boxes/CountryInfo',
  component: CountryInfo,
  tags: ['autodocs'],
  args: { content: { country: { token: 'BR', title: 'Brazil' } } },
} satisfies Meta<typeof CountryInfo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** A term without a title shows its token. */
export const TokenOnly: Story = {
  args: { content: { country: { token: 'BR' } } },
};
