import { describe, expect, it } from 'vitest';
import {
  getSocialLink,
  getSocialLinksWithUrl,
  getSocialLinkUrl,
  getWebsiteUrl,
} from './socialLinks';
import type { SocialMediaItem } from './types';

const LINKS: SocialMediaItem[] = [
  {
    '@id': 'a',
    id: 'mastodon',
    title: 'Mastodon',
    href: [{ '@id': 'https://plone.social/@acme' }],
  },
  { '@id': 'b', id: 'github', title: 'GitHub', href: [] },
  {
    '@id': 'c',
    id: 'website',
    title: 'Web site',
    href: [{ '@id': 'https://acme.example' }],
  },
];

describe('social links', () => {
  it('finds an entry by network', () => {
    expect(getSocialLink(LINKS, 'github')?.['@id']).toBe('b');
    expect(getSocialLink(undefined, 'github')).toBeUndefined();
  });

  it('reads the address of an entry', () => {
    expect(getSocialLinkUrl(LINKS, 'mastodon')).toBe(
      'https://plone.social/@acme',
    );
    expect(getSocialLinkUrl(LINKS, 'github')).toBeUndefined();
  });

  it('reads the web site', () => {
    expect(getWebsiteUrl(LINKS)).toBe('https://acme.example');
    expect(getWebsiteUrl(null)).toBeUndefined();
  });

  it('lists the entries that have an address', () => {
    expect(getSocialLinksWithUrl(LINKS)).toEqual([
      { id: 'mastodon', title: 'Mastodon', url: 'https://plone.social/@acme' },
      { id: 'website', title: 'Web site', url: 'https://acme.example' },
    ]);
  });
});
