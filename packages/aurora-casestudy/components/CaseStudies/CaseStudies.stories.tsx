import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from '../../.storybook/test';
import { CASE_STUDY_SUMMARIES } from '../../.storybook/fixtures';
import CaseStudies from './CaseStudies';

/**
 * The case studies of an organization, at the foot of its page: the
 * projects it delivered, and the case studies about it.
 */
const meta = {
  title: 'Components/Case studies/CaseStudies',
  component: CaseStudies,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  args: { case_studies: CASE_STUDY_SUMMARIES },
} satisfies Meta<typeof CaseStudies>;

export default meta;
type Story = StoryObj<typeof meta>;

export const BothGroups: Story = {
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('heading', { name: 'Projects' }),
    ).toBeInTheDocument();
    await expect(
      canvas.getByRole('heading', { name: 'Case studies' }),
    ).toBeInTheDocument();
  },
};

export const ProvidedOnly: Story = {
  args: { case_studies: { provided: CASE_STUDY_SUMMARIES.provided } },
};
