import React from 'react';
import type { Decorator, Meta, StoryObj } from '@storybook/react';
import Wrapper from '@plone/volto/storybook';

import SinceInfo from './SinceInfo';
import type { CaseStudy } from '../../../types/content';

const PLONE_ORG = {
  '@id': 'https://6.demo.plone.org/en/plone-org',
  '@type': 'CaseStudy',
  UID: 'plone-org-uid',
  title: 'New Plone.org',
  start: '2023-10-01',
} as unknown as CaseStudy;

const withWrapper: Decorator = (Story) => (
  <Wrapper anonymous>
    <div style={{ padding: 24 }}>
      <Story />
    </div>
  </Wrapper>
);

const meta = {
  title: 'Public/InfoBlocks/SinceInfo',
  component: SinceInfo,
  decorators: [withWrapper],
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    content: { control: 'object' },
    format: { control: 'radio', options: ['year', 'date'] },
    className: { control: 'text' },
  },
} satisfies Meta<typeof SinceInfo>;

export default meta;
type Story = StoryObj<typeof meta>;

/** `config.settings.casestudy.metadata.startFormat` is `year` by default. */
export const Year: Story = {
  args: { content: PLONE_ORG, format: 'year' },
};

/** The whole date, in the current locale. */
export const FullDate: Story = {
  args: { content: PLONE_ORG, format: 'date' },
};

/** With no start date the block drops out entirely, heading included. */
export const Empty: Story = {
  args: {
    content: { ...PLONE_ORG, start: null } as unknown as CaseStudy,
    format: 'year',
  },
};
