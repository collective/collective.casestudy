import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import Wrapper from '@plone/volto/storybook';
import SinceInfo from './SinceInfo';
import type { CaseStudy } from '../../../types/content';
import type { StartFormat } from '../../../types/settings';

const PLONE_ORG = {
  '@id': 'http://localhost:8080/Plone/plone-org',
  '@type': 'CaseStudy',
  title: 'New Plone.org',
  start: '2023-10-01',
} as unknown as CaseStudy;

function renderSince(
  content: CaseStudy,
  format: StartFormat = 'year',
  className?: string,
) {
  return render(
    <Wrapper anonymous>
      <SinceInfo content={content} format={format} className={className} />
    </Wrapper>,
  );
}

describe('SinceInfo', () => {
  it('renders a "Since" heading', () => {
    const { getByText } = renderSince(PLONE_ORG);
    expect(getByText('Since')).toBeTruthy();
  });

  it('shows the year alone with the year format', () => {
    const { container } = renderSince(PLONE_ORG, 'year');
    expect(container.querySelector('time')?.textContent).toBe('2023');
  });

  it('shows the whole date with the date format', () => {
    const { container } = renderSince(PLONE_ORG, 'date');
    expect(container.querySelector('time')?.textContent).toBe(
      'October 1, 2023',
    );
  });

  it('keeps the machine-readable date on the element', () => {
    const { container } = renderSince(PLONE_ORG, 'year');
    expect(container.querySelector('time')?.getAttribute('dateTime')).toBe(
      '2023-10-01',
    );
  });

  it('renders nothing when the case study has no start date', () => {
    const none = { ...PLONE_ORG, start: null } as unknown as CaseStudy;
    const { container } = renderSince(none);
    expect(container.querySelector('.start-info')).toBeNull();
  });

  it('appends a caller class without dropping its own', () => {
    const { container } = renderSince(PLONE_ORG, 'year', 'metadata-box');
    const el = container.querySelector('.start-info');
    expect(el?.classList.contains('metadata-box')).toBe(true);
  });
});
