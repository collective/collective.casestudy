import { screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { CASESTUDY_SETTINGS } from '@plone-collective/casestudy';
import { CASE_STUDY, ORGANIZATION } from '../../.storybook/fixtures';
import { renderInRoot, renderWithRouter } from '../../testing';
import CaseStudyMetadataBody from './CaseStudyMetadata/CaseStudyMetadataBody';
import CaseStudyMetadataView from './CaseStudyMetadata/CaseStudyMetadataView';
import CaseStudyMetadataBlockInfo from './CaseStudyMetadata';
import OrganizationMetadataBody from './OrganizationMetadata/OrganizationMetadataBody';
import OrganizationMetadataView from './OrganizationMetadata/OrganizationMetadataView';
import OrganizationMetadataBlockInfo from './OrganizationMetadata';

afterEach(() => vi.restoreAllMocks());

const headings = () =>
  screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent);

describe('CaseStudyMetadataBody', () => {
  it('shows a box for each section with a value, in order', () => {
    renderWithRouter(
      <CaseStudyMetadataBody
        data={{}}
        content={CASE_STUDY}
        settings={CASESTUDY_SETTINGS}
      />,
    );
    expect(headings()).toEqual([
      'Organizations',
      'Providers',
      'Industry',
      'Country',
      'Since',
      'Usage',
      'Versions',
      'Website',
      'What',
    ]);
    expect(
      screen.getByRole('link', { name: 'Visit external website' }),
    ).toHaveAttribute('href', 'https://plone.org');
    expect(
      screen.getByRole('img', { name: 'The home page of plone.org' }),
    ).toBeInTheDocument();
  });

  it('follows the order and the formats of the settings', () => {
    const { container } = renderWithRouter(
      <CaseStudyMetadataBody
        data={{ layout: 'compact' }}
        content={CASE_STUDY}
        settings={{
          metadata: {
            ...CASESTUDY_SETTINGS.metadata,
            order: ['start', 'organizations'],
            startFormat: 'date',
            organizationsDisplay: 'name',
          },
        }}
      />,
    );
    expect(headings()).toEqual(['Since', 'Organizations']);
    expect(screen.getByText('October 1, 2023')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Plone Foundation' })).toHaveClass(
      'with-title',
    );
    expect(container.firstElementChild).toHaveClass('layout-compact');
  });
});

describe('CaseStudyMetadataView', () => {
  it('shows the case study of the page', async () => {
    renderInRoot(() => <CaseStudyMetadataView data={{}} />, CASE_STUDY);
    expect(
      await screen.findByRole('heading', { name: 'Country' }),
    ).toBeInTheDocument();
  });

  it('renders nothing on another page', async () => {
    const { container } = renderInRoot(
      () => <CaseStudyMetadataView data={{}} />,
      ORGANIZATION,
    );
    await waitFor(() => expect(container.querySelector('aside')).toBeNull());
  });

  it('loads the case study picked as its source', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      Response.json({
        ...CASE_STUDY,
        title: 'Other',
        country: { token: 'PT', title: 'Portugal' },
      }),
    );
    renderInRoot(
      () => (
        <CaseStudyMetadataView
          data={{
            case_study_source: [{ '@id': 'http://localhost:3000/cases/other' }],
          }}
        />
      ),
      ORGANIZATION,
    );
    expect(await screen.findByText('Portugal')).toBeInTheDocument();
    expect(fetchSpy).toHaveBeenCalledWith(
      '/@casestudy-content/cases/other',
      expect.objectContaining({ credentials: 'include' }),
    );
  });

  it('is a block with settings and no edit component', () => {
    expect(CaseStudyMetadataBlockInfo.id).toBe('case_study_metadata');
    expect('edit' in CaseStudyMetadataBlockInfo).toBe(false);
    expect(
      CaseStudyMetadataBlockInfo.blockSchema().fieldsets[0].fields,
    ).toEqual(['case_study_source', 'layout']);
  });
});

describe('OrganizationMetadataBody', () => {
  it('shows each value with its label', () => {
    renderWithRouter(<OrganizationMetadataBody content={ORGANIZATION} />);
    const terms = screen.getAllByRole('term').map((term) => term.textContent);
    expect(terms).toEqual([
      'Contact Person',
      'Contact Email',
      'Contact Phone Number',
      'Country',
      'Organization Size',
      'Website',
      'What',
    ]);
    expect(
      screen.getByRole('link', { name: 'Visit external website' }),
    ).toHaveAttribute('href', 'https://plone.org');
    expect(
      screen.getByRole('img', { name: 'Logo of Plone Foundation' }),
    ).toBeInTheDocument();
  });

  it('leaves out the values it does not have', () => {
    renderWithRouter(
      <OrganizationMetadataBody
        content={{ '@id': '/a', '@type': 'Organization', title: 'Acme' }}
      />,
    );
    expect(screen.queryAllByRole('term')).toEqual([]);
  });
});

describe('OrganizationMetadataView', () => {
  it('shows the organization of the page', async () => {
    renderInRoot(() => <OrganizationMetadataView data={{}} />, ORGANIZATION);
    expect(await screen.findByText('Jane Doe')).toBeInTheDocument();
  });

  it('renders nothing on another page', async () => {
    const { container } = renderInRoot(
      () => <OrganizationMetadataView data={{}} />,
      CASE_STUDY,
    );
    await waitFor(() => expect(container.querySelector('aside')).toBeNull());
  });

  it('has a source in its settings', () => {
    expect(
      OrganizationMetadataBlockInfo.blockSchema().properties.organization_source
        .widget,
    ).toBe('object_browser');
  });
});
