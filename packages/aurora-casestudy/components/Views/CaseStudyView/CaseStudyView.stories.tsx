import type { Meta, StoryObj } from '@storybook/react-vite';
import { CASESTUDY_SETTINGS } from '@plone-collective/casestudy';
import { expect } from '../../../.storybook/test';
import { CASE_STUDY } from '../../../.storybook/fixtures';
import { CaseStudyViewBody } from './CaseStudyView';

/**
 * The page of a case study without blocks: its title, description and
 * metadata. A case study with blocks shows its blocks, the metadata block
 * among them.
 */
const meta = {
  title: 'Views/CaseStudyView',
  component: CaseStudyViewBody,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
  args: { content: CASE_STUDY, settings: CASESTUDY_SETTINGS },
} satisfies Meta<typeof CaseStudyViewBody>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('heading', { level: 1, name: 'New plone.org' }),
    ).toBeInTheDocument();
  },
};
