import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import {
  KITCONCEPT,
  ORGANIZATION,
  PLONE_FOUNDATION,
  PROVIDER,
  SCREENSHOT,
  SOCIAL_LINKS,
} from '../.storybook/fixtures';
import { renderWithRouter } from '../testing';
import OrganizationHeader from './OrganizationHeader/OrganizationHeader';
import OrganizationInfo from './OrganizationInfo/OrganizationInfo';
import OrganizationLink from './OrganizationLink/OrganizationLink';
import OrganizationList from './OrganizationList/OrganizationList';
import OrganizationLogo from './OrganizationLogo/OrganizationLogo';
import OrganizationSocialLinks from './OrganizationSocialLinks/OrganizationSocialLinks';
import PreviewImage from './PreviewImage/PreviewImage';
import ProviderInfo from './ProviderInfo/ProviderInfo';
import VerifiedBadge from './VerifiedBadge/VerifiedBadge';

describe('OrganizationLink', () => {
  it('links to the organization by name', () => {
    renderWithRouter(<OrganizationLink item={PLONE_FOUNDATION} />);
    const link = screen.getByRole('link', { name: 'Plone Foundation' });
    expect(link).toHaveAttribute('href', '/organizations/plone-foundation');
    expect(link).toHaveClass('with-title');
  });

  it('shows the logo, resolved against its image', () => {
    renderWithRouter(<OrganizationLink item={PLONE_FOUNDATION} showLogo />);
    expect(
      screen.getByRole('img', { name: 'Plone Foundation' }),
    ).toHaveAttribute('src', 'fixtures/logo-plone-foundation.png');
  });

  it('shows the name of an organization without a logo', () => {
    renderWithRouter(<OrganizationLink item={KITCONCEPT} showLogo />);
    expect(screen.getByRole('link', { name: 'kitconcept' })).toHaveClass(
      'with-title',
    );
  });
});

describe('OrganizationList', () => {
  it('links every organization', () => {
    renderWithRouter(
      <OrganizationList items={[PLONE_FOUNDATION, KITCONCEPT]} />,
    );
    expect(screen.getAllByRole('link')).toHaveLength(2);
  });
});

describe('OrganizationLogo and PreviewImage', () => {
  it('name the organization without a caption', () => {
    render(<OrganizationLogo content={ORGANIZATION} />);
    expect(
      screen.getByRole('img', { name: 'Logo of Plone Foundation' }),
    ).toHaveAttribute('src', 'fixtures/logo-plone-foundation.png');
  });

  it('render nothing without an image', () => {
    const { container } = render(
      <>
        <OrganizationLogo content={{ title: 'Acme' }} />
        <PreviewImage link={null} />
      </>,
    );
    expect(container).toBeEmptyDOMElement();
  });

  it('use the caption as the text alternative', () => {
    render(<PreviewImage link={SCREENSHOT} caption="Home page" />);
    expect(screen.getByRole('img', { name: 'Home page' })).toHaveAttribute(
      'width',
      '1200',
    );
  });
});

describe('OrganizationSocialLinks', () => {
  it('links the networks with an address', () => {
    render(
      <OrganizationSocialLinks
        content={{
          social_links: [
            ...SOCIAL_LINKS,
            { '@id': 'x', id: 'x', title: 'Empty', href: [] },
          ],
        }}
      />,
    );
    const nav = screen.getByRole('navigation', { name: 'Social networks' });
    expect(nav.querySelectorAll('a')).toHaveLength(3);
    expect(screen.getByRole('link', { name: 'Mastodon' })).toHaveAttribute(
      'href',
      'https://fosstodon.org/@plone',
    );
  });

  it('renders nothing without links', () => {
    const { container } = render(<OrganizationSocialLinks content={{}} />);
    expect(container).toBeEmptyDOMElement();
  });
});

describe('OrganizationHeader', () => {
  it('shows the title, description and label', () => {
    render(<OrganizationHeader content={PROVIDER} label="Provider" />);
    expect(
      screen.getByRole('heading', { level: 1, name: 'kitconcept' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Provider')).toHaveClass('organizationLabel');
    expect(screen.queryByRole('img', { name: 'Verified provider' })).toBeNull();
  });

  it('shows the badge of a verified provider', () => {
    render(<OrganizationHeader content={PROVIDER} isVerified />);
    expect(
      screen.getByRole('img', { name: 'Verified provider' }),
    ).toBeInTheDocument();
    render(<VerifiedBadge className="extra" />);
    expect(
      screen.getAllByRole('img', { name: 'Verified provider' })[1],
    ).toHaveClass('verified-badge', 'extra');
  });
});

describe('OrganizationInfo and ProviderInfo', () => {
  it('show the address and the industry of an organization', () => {
    render(<OrganizationInfo content={ORGANIZATION} />);
    expect(
      screen.getByRole('heading', { name: 'Address' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Industry' }),
    ).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Contact' })).toBeNull();
  });

  it('show the address, contact and services of a provider', () => {
    render(<ProviderInfo content={PROVIDER} />);
    for (const name of ['Address', 'Contact', 'Services']) {
      expect(screen.getByRole('heading', { name })).toBeInTheDocument();
    }
  });
});
