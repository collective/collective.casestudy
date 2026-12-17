import { screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { CASE_STUDY_SUMMARIES, ORGANIZATION } from '../../.storybook/fixtures';
import { renderWithRouter } from '../../testing';
import CaseStudies from './CaseStudies';
import CaseStudiesSlot from './CaseStudiesSlot';
import CaseStudyEntry from './CaseStudyEntry';
import CaseStudyGroup from './CaseStudyGroup';

describe('CaseStudyEntry', () => {
  it('links the case study, with a decorative screenshot', () => {
    const { container } = renderWithRouter(
      <ul>
        <CaseStudyEntry item={CASE_STUDY_SUMMARIES.provided[0]} />
      </ul>,
    );
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', '/case-studies/plone-org');
    expect(link).toHaveTextContent('New plone.org');
    expect(container.querySelector('img')).toHaveAttribute(
      'src',
      'fixtures/screenshot-plone-org.png',
    );
    expect(container.querySelector('img')).toHaveAttribute('alt', '');
  });

  it('has no image without a screenshot', () => {
    const { container } = renderWithRouter(
      <ul>
        <CaseStudyEntry item={CASE_STUDY_SUMMARIES.received[0]} />
      </ul>,
    );
    expect(container.querySelector('img')).toBeNull();
  });
});

describe('CaseStudyGroup', () => {
  it('lists the case studies under its heading', () => {
    renderWithRouter(
      <CaseStudyGroup items={CASE_STUDY_SUMMARIES.provided} title="Projects" />,
    );
    const group = screen.getByRole('heading', {
      name: 'Projects',
    }).parentElement!;
    expect(within(group).getAllByRole('listitem')).toHaveLength(2);
  });

  it('renders nothing when empty', () => {
    const { container } = renderWithRouter(
      <CaseStudyGroup items={[]} title="Projects" />,
    );
    expect(container).toBeEmptyDOMElement();
  });
});

describe('CaseStudies', () => {
  it('shows the provided and the received case studies apart', () => {
    const { container } = renderWithRouter(
      <CaseStudies case_studies={CASE_STUDY_SUMMARIES} />,
    );
    expect(container.querySelector('.provided.full')).toHaveTextContent(
      'Projects',
    );
    expect(container.querySelector('.received')).toHaveTextContent(
      'Case studies',
    );
  });

  it('leaves out an empty group, and renders nothing when both are', () => {
    const { container } = renderWithRouter(
      <CaseStudies case_studies={{ provided: [], received: [] }} />,
    );
    expect(container).toBeEmptyDOMElement();
  });

  it('takes the case studies of the content in the slot', () => {
    renderWithRouter(<CaseStudiesSlot content={ORGANIZATION} />);
    expect(
      screen.getByRole('heading', { name: 'Case studies' }),
    ).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Projects' })).toBeNull();
  });
});
