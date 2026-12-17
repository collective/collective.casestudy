import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import Wrapper from '@plone/volto/storybook';
import OrganizationList from './OrganizationList';
import type { OrganizationSummary } from '../../types/content';

function organization(id: string, title: string): OrganizationSummary {
  return {
    '@id': `http://localhost:8080/Plone/${id}`,
    '@type': 'Organization',
    UID: `${id}-uid`,
    title,
    description: '',
    review_state: 'published',
    image_field: '',
    image_scales: null,
  } as unknown as OrganizationSummary;
}

function withLogo(item: OrganizationSummary): OrganizationSummary {
  return {
    ...item,
    image_field: 'preview_image_link',
    image_scales: {
      preview_image_link: [
        {
          'content-type': 'image/png',
          download: '@@images/image.png',
          width: 600,
          height: 131,
          base_path: '/logos/acme',
          scales: {},
        },
      ],
    },
  } as unknown as OrganizationSummary;
}

function renderList(
  items: OrganizationSummary[],
  className?: string,
  showLogo?: boolean,
) {
  return render(
    <Wrapper anonymous>
      <OrganizationList
        items={items}
        className={className}
        showLogo={showLogo}
      />
    </Wrapper>,
  );
}

describe('OrganizationList', () => {
  it('links every organization, in order', () => {
    const { container } = renderList([
      organization('acme', 'Acme Inc.'),
      organization('globex', 'Globex'),
    ]);
    const links = container.querySelectorAll(
      '.organization-list a.organization-link',
    );
    expect(Array.from(links).map((a) => a.textContent)).toEqual([
      'Acme Inc.',
      'Globex',
    ]);
    expect(links[0].getAttribute('href')).toBe('/acme');
  });

  it('appends a caller class without dropping its own', () => {
    const { container } = renderList([organization('acme', 'Acme')], 'extra');
    const classes = container.querySelector('.organization-list')?.classList;
    expect(classes?.contains('extra')).toBe(true);
  });

  it('shows the logo of an organization that has one, by default', () => {
    const { container } = renderList([
      withLogo(organization('acme', 'Acme Inc.')),
      organization('globex', 'Globex'),
    ]);
    const links = container.querySelectorAll('a.organization-link');
    expect(links[0].classList.contains('with-logo')).toBe(true);
    expect(links[0].querySelector('img')?.getAttribute('alt')).toBe(
      'Acme Inc.',
    );
    // No logo: the name, so the list never holds an empty link.
    expect(links[1].classList.contains('with-title')).toBe(true);
    expect(links[1].textContent).toBe('Globex');
  });

  it('shows every organization by name when logos are off', () => {
    const { container } = renderList(
      [withLogo(organization('acme', 'Acme Inc.'))],
      undefined,
      false,
    );
    const link = container.querySelector('a.organization-link');
    expect(link?.querySelector('img')).toBeNull();
    expect(link?.classList.contains('with-title')).toBe(true);
    expect(link?.textContent).toBe('Acme Inc.');
  });
});
