import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from '../../../.storybook/test';
import { PROVIDER } from '../../../.storybook/fixtures';
import CaseStudies from '../../CaseStudies/CaseStudies';
import { ProviderViewBody } from './ProviderView';

/**
 * The page of a provider whose listing is public: the header, with the
 * badge of a verified provider, its address, contact and services, the text
 * about it, and its case studies.
 */
const meta = {
  title: 'Views/ProviderView',
  component: ProviderViewBody,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
  args: {
    content: PROVIDER,
    footer: <CaseStudies case_studies={PROVIDER.case_studies} />,
  },
} satisfies Meta<typeof ProviderViewBody>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Verified: Story = {
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('img', { name: 'Verified provider' }),
    ).toBeInTheDocument();
  },
};

/** A listed provider, not verified yet: no badge. */
export const Listed: Story = {
  args: {
    content: {
      ...PROVIDER,
      workflow_states: [
        'simple_publication_workflow|published',
        'provider_workflow|listed',
      ],
    },
  },
};
