import React from 'react';
import type { Decorator, Meta, StoryObj } from '@storybook/react';
import Wrapper from '@plone/volto/storybook';

import CountryInfo from './CountryInfo';
import type { CaseStudy } from '../../../types/content';

const PLONE_ORG = {
  '@id': 'https://6.demo.plone.org/en/plone-org',
  '@type': 'CaseStudy',
  UID: 'plone-org-uid',
  title: 'New Plone.org',
  country: { token: 'US', title: 'United States' },
} as unknown as CaseStudy;

const withWrapper: Decorator = (Story) => (
  <Wrapper anonymous>
    <div style={{ padding: 24 }}>
      <Story />
    </div>
  </Wrapper>
);

const meta = {
  title: 'Public/InfoBlocks/CountryInfo',
  component: CountryInfo,
  decorators: [withWrapper],
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    content: { control: 'object' },
    className: { control: 'text' },
  },
} satisfies Meta<typeof CountryInfo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { content: PLONE_ORG },
};

/** The code rides along as a class, so a site can style per country. */
export const Brazil: Story = {
  args: {
    content: {
      ...PLONE_ORG,
      country: { token: 'BR', title: 'Brazil' },
    } as unknown as CaseStudy,
  },
};

/** With no country set the block drops out entirely, heading included. */
export const Empty: Story = {
  args: {
    content: { ...PLONE_ORG, country: null } as unknown as CaseStudy,
  },
};
