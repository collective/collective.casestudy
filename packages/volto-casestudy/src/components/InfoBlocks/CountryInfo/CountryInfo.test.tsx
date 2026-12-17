import { describe, it, expect, vi } from 'vitest';
import { render } from '@testing-library/react';
import Wrapper from '@plone/volto/storybook';
import CountryInfo from './CountryInfo';
import type { CaseStudy } from '../../../types/content';

vi.mock('react-intl', async (importOriginal) => {
  const actual = await importOriginal<typeof import('react-intl')>();
  return {
    ...actual,
    useIntl: () => ({
      formatMessage: ({ defaultMessage }: { defaultMessage: string }) =>
        defaultMessage,
    }),
  };
});

const PLONE_ORG = {
  '@id': 'http://localhost:8080/Plone/plone-org',
  '@type': 'CaseStudy',
  title: 'New Plone.org',
  country: { token: 'BR', title: 'Brazil' },
} as unknown as CaseStudy;

function renderCountry(content: CaseStudy, className?: string) {
  return render(
    <Wrapper anonymous>
      <CountryInfo content={content} className={className} />
    </Wrapper>,
  );
}

describe('CountryInfo', () => {
  it('renders a heading', () => {
    const { getByText } = renderCountry(PLONE_ORG);
    expect(getByText('Country')).toBeTruthy();
  });

  it('renders the country title, not its code', () => {
    const { getByText, queryByText } = renderCountry(PLONE_ORG);
    expect(getByText('Brazil')).toBeTruthy();
    expect(queryByText('BR')).toBeNull();
  });

  it('marks the country with its code as a class', () => {
    const { container } = renderCountry(PLONE_ORG);
    expect(container.querySelector('.country.BR')).not.toBeNull();
  });

  it('falls back to the code when the term has no title', () => {
    const bare = {
      ...PLONE_ORG,
      country: { token: 'BR' },
    } as unknown as CaseStudy;
    const { getByText } = renderCountry(bare);
    expect(getByText('BR')).toBeTruthy();
  });

  it('renders nothing when the case study has no country', () => {
    const none = { ...PLONE_ORG, country: null } as unknown as CaseStudy;
    const { container } = renderCountry(none);
    expect(container.querySelector('.country-info')).toBeNull();
  });

  it('appends a caller class without dropping its own', () => {
    const { container } = renderCountry(PLONE_ORG, 'metadata-box');
    const el = container.querySelector('.country-info');
    expect(el?.classList.contains('metadata-box')).toBe(true);
  });

  it('survives content with no country field at all', () => {
    const bare = { '@id': '/plone-org' } as unknown as CaseStudy;
    expect(() => renderCountry(bare)).not.toThrow();
  });
});
