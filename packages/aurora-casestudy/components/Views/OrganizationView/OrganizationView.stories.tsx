import type { Meta, StoryObj } from '@storybook/react-vite';
import { ORGANIZATION } from '../../../.storybook/fixtures';
import CaseStudies from '../../CaseStudies/CaseStudies';
import { OrganizationViewBody } from './OrganizationView';

/**
 * The page of an organization: its header, address and industry, and the
 * case studies about it, which the `organizationFooter` slot adds.
 */
const meta = {
  title: 'Views/OrganizationView',
  component: OrganizationViewBody,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
  args: {
    content: ORGANIZATION,
    footer: <CaseStudies case_studies={ORGANIZATION.case_studies} />,
  },
} satisfies Meta<typeof OrganizationViewBody>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Without case studies, the slot adds nothing. */
export const WithoutCaseStudies: Story = { args: { footer: null } };
