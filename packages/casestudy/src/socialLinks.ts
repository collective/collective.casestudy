import type { SocialMediaItem } from './types';

/** The network id of a plain web site in `social_links`. */
export const WEBSITE_NETWORK_ID = 'website';

/**
 * The first `social_links` entry of a network.
 *
 * @param links - The content's `social_links`.
 * @param id - A network id, such as `website` or `mastodon`.
 */
export function getSocialLink(
  links: SocialMediaItem[] | undefined | null,
  id: string,
): SocialMediaItem | undefined {
  return (links ?? []).find((link) => link?.id === id);
}

/**
 * The address of a `social_links` entry. Its `href` is an object browser
 * value, a list: only its first item counts.
 */
export function getSocialLinkUrl(
  links: SocialMediaItem[] | undefined | null,
  id: string,
): string | undefined {
  return getSocialLink(links, id)?.href?.[0]?.['@id'];
}

/**
 * The organization's own web site. `Organization` has no `remoteUrl`: its
 * site is a `website` entry of `social_links`.
 */
export function getWebsiteUrl(
  links: SocialMediaItem[] | undefined | null,
): string | undefined {
  return getSocialLinkUrl(links, WEBSITE_NETWORK_ID);
}

/**
 * The `social_links` entries that have an address, in their order: an entry
 * without one has nowhere to link to.
 */
export function getSocialLinksWithUrl(
  links: SocialMediaItem[] | undefined | null,
): { id: string; title: string; url: string }[] {
  return (links ?? []).flatMap((link) => {
    const url = link?.href?.[0]?.['@id'];
    return link?.id && url ? [{ id: link.id, title: link.title || link.id, url }] : [];
  });
}
