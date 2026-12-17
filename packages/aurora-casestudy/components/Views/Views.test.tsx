import { screen } from '@testing-library/react';
import { beforeAll, describe, expect, it } from 'vitest';
import config from '@plone/registry';
import { CASESTUDY_SETTINGS } from '@plone-collective/casestudy';
import { CASE_STUDY, ORGANIZATION, PROVIDER } from '../../.storybook/fixtures';
import {
  registerContainer,
  renderInRoot,
  renderWithRouter,
} from '../../testing';
import installSlots from '../../config/slots';
import CaseStudyView, {
  CaseStudyViewBody,
} from './CaseStudyView/CaseStudyView';
import OrganizationView, {
  OrganizationViewBody,
} from './OrganizationView/OrganizationView';
import ProviderView, { ProviderViewBody } from './ProviderView/ProviderView';

beforeAll(() => {
  registerContainer();
  installSlots(config);
});

describe('CaseStudyView', () => {
  it('shows the title, the description and the metadata without blocks', () => {
    renderWithRouter(
      <CaseStudyViewBody content={CASE_STUDY} settings={CASESTUDY_SETTINGS} />,
    );
    expect(
      screen.getByRole('heading', { level: 1, name: 'New plone.org' }),
    ).toHaveClass('documentFirstHeading');
    expect(screen.getByText(CASE_STUDY.description!)).toHaveClass(
      'documentDescription',
    );
    expect(screen.getByRole('complementary')).toHaveClass(
      'casestudy-metadata-block',
    );
  });

  it('renders the case study of the page', async () => {
    renderInRoot(CaseStudyView, CASE_STUDY);
    expect(
      await screen.findByRole('heading', { level: 1, name: 'New plone.org' }),
    ).toBeInTheDocument();
  });

  it('falls back to the metadata when the blocks are empty', async () => {
    renderInRoot(CaseStudyView, {
      ...CASE_STUDY,
      blocks: {},
      blocks_layout: { items: [] },
    });
    expect(
      await screen.findByRole('heading', { level: 1, name: 'New plone.org' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('complementary')).toHaveClass(
      'casestudy-metadata-block',
    );
  });
});

describe('OrganizationView', () => {
  it('shows the header, the address and the footer', () => {
    renderWithRouter(
      <OrganizationViewBody content={ORGANIZATION} footer={<p>Footer</p>} />,
    );
    expect(
      screen.getByRole('heading', { level: 1, name: 'Plone Foundation' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Address' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Footer')).toBeInTheDocument();
  });

  it('shows the case studies of the organization through its slot', async () => {
    renderInRoot(OrganizationView, ORGANIZATION);
    expect(
      await screen.findByRole('heading', { name: 'Case studies' }),
    ).toBeInTheDocument();
  });

  it('leaves the slot empty without case studies', async () => {
    renderInRoot(OrganizationView, { ...ORGANIZATION, case_studies: {} });
    await screen.findByRole('heading', { level: 1 });
    expect(screen.queryByRole('heading', { name: 'Case studies' })).toBeNull();
  });
});

describe('ProviderView', () => {
  it('shows a verified provider, its information and the text about it', () => {
    renderWithRouter(<ProviderViewBody content={PROVIDER} />);
    expect(screen.getByText('Provider')).toHaveClass('organizationLabel');
    expect(
      screen.getByRole('img', { name: 'Verified provider' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Services' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'About' })).toBeInTheDocument();
    expect(
      screen.getByText(
        'We build sites, intranets and applications with Plone.',
      ),
    ).toBeInTheDocument();
  });

  it('has no badge for a listed provider', () => {
    renderWithRouter(
      <ProviderViewBody
        content={{ ...PROVIDER, workflow_states: ['provider_workflow|listed'] }}
      />,
    );
    expect(screen.queryByRole('img', { name: 'Verified provider' })).toBeNull();
  });

  it('shows both groups of case studies through its slot', async () => {
    renderInRoot(ProviderView, PROVIDER);
    expect(
      await screen.findByRole('heading', { name: 'Projects' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Case studies' }),
    ).toBeInTheDocument();
  });
});
