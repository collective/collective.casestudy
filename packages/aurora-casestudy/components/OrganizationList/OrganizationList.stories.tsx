import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  KITCONCEPT,
  PLONE_FOUNDATION,
  SIMPLES,
} from '../../.storybook/fixtures';
import OrganizationList from './OrganizationList';

/** The organizations or the providers of a case study, as a row of links. */
const meta = {
  title: 'Components/OrganizationList',
  component: OrganizationList,
  tags: ['autodocs'],
  args: { items: [PLONE_FOUNDATION, KITCONCEPT, SIMPLES] },
} satisfies Meta<typeof OrganizationList>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Logos, and the names of those without one. */
export const Logos: Story = {};

export const Names: Story = { args: { showLogo: false } };
