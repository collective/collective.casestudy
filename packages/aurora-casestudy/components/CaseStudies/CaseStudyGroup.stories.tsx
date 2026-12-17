import type { Meta, StoryObj } from '@storybook/react-vite';
import { CASE_STUDY_SUMMARIES } from '../../.storybook/fixtures';
import CaseStudyGroup from './CaseStudyGroup';

/** A group of case studies under its heading. */
const meta = {
  title: 'Components/Case studies/CaseStudyGroup',
  component: CaseStudyGroup,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
  args: { items: CASE_STUDY_SUMMARIES.provided, title: 'Projects' },
} satisfies Meta<typeof CaseStudyGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
