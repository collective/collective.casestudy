import type { Meta, StoryObj } from '@storybook/react-vite';
import TermList from './TermList';

/** Vocabulary terms on one line, separated by commas. */
const meta = {
  title: 'Components/TermList',
  component: TermList,
  tags: ['autodocs'],
  args: {
    terms: [
      { token: 'intranet', title: 'Intranet' },
      { token: 'website', title: 'Website' },
      { token: 'portal', title: 'Portal' },
    ],
  },
} satisfies Meta<typeof TermList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const OneTerm: Story = {
  args: { terms: [{ token: '6.1', title: 'Plone 6.1' }] },
};
