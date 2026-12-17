import type { Meta, StoryObj } from '@storybook/react-vite';
import { CASE_STUDY_SUMMARIES } from '../../.storybook/fixtures';
import CaseStudyEntry from './CaseStudyEntry';

/** One case study in a list: its screenshot, title and description. */
const meta = {
  title: 'Components/Case studies/CaseStudyEntry',
  component: CaseStudyEntry,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <ul className="case-studies-list" style={{ width: 360 }}>
        <Story />
      </ul>
    ),
  ],
  args: { item: CASE_STUDY_SUMMARIES.provided[0] },
} satisfies Meta<typeof CaseStudyEntry>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WithScreenshot: Story = {};

export const WithoutScreenshot: Story = {
  args: { item: CASE_STUDY_SUMMARIES.received[0] },
};
