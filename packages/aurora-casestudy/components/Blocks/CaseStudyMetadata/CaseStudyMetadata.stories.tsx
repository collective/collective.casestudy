import type { Meta, StoryObj } from '@storybook/react-vite';
import { CASESTUDY_SETTINGS } from '@plone-collective/casestudy';
import { expect } from '../../../.storybook/test';
import { CASE_STUDY } from '../../../.storybook/fixtures';
import CaseStudyMetadataBody from './CaseStudyMetadataBody';

/**
 * The **Case Study Metadata** block: the screenshot of the case study, then
 * a box for each of its values, in the order of the `casestudy.metadata`
 * settings. The stories give it the case study the block reads from the
 * page.
 */
const meta = {
  title: 'Blocks/CaseStudyMetadata',
  component: CaseStudyMetadataBody,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
  args: {
    data: { '@type': 'case_study_metadata' },
    content: CASE_STUDY,
    settings: CASESTUDY_SETTINGS,
  },
} satisfies Meta<typeof CaseStudyMetadataBody>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Full: Story = {
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('link', { name: 'Visit external website' }),
    ).toHaveAttribute('href', 'https://plone.org');
  },
};

export const Compact: Story = {
  args: { data: { '@type': 'case_study_metadata', layout: 'compact' } },
};

/** The `startFormat` setting at `date`, and the organizations by name. */
export const OtherSettings: Story = {
  args: {
    settings: {
      metadata: {
        ...CASESTUDY_SETTINGS.metadata,
        startFormat: 'date',
        organizationsDisplay: 'name',
      },
    },
  },
};

/** An `order` setting with three sections only. */
export const SomeSections: Story = {
  args: {
    settings: {
      metadata: {
        ...CASESTUDY_SETTINGS.metadata,
        order: ['country', 'industry', 'start'],
      },
    },
  },
};
