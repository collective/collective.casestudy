import { useTranslation } from 'react-i18next';
import {
  getSocialLinksWithUrl,
  type Organization,
} from '@plone-collective/casestudy';
import { cx } from '../../helpers/cx';

export interface OrganizationSocialLinksProps {
  /** The organization: its `social_links`. */
  content: Pick<Organization, 'social_links'>;
  align?: 'left' | 'center' | 'right';
  size?: 'small' | 'medium' | 'large';
  className?: string;
}

/**
 * The networks an organization is on, as a list of links named by network.
 * An entry without an address is left out, and so is the list when none is
 * left.
 */
export default function OrganizationSocialLinks({
  content,
  align,
  size,
  className,
}: OrganizationSocialLinksProps) {
  const { t } = useTranslation();
  const links = getSocialLinksWithUrl(content?.social_links);
  if (!links.length) return null;

  return (
    <nav
      aria-label={t('casestudy.socialLinks')}
      className={cx(
        'socialNetworks',
        align && `align-${align}`,
        size && `size-${size}`,
        className,
      )}
    >
      <ul>
        {links.map((link) => (
          <li key={`${link.id}-${link.url}`} className={`network ${link.id}`}>
            <a href={link.url} rel="noopener noreferrer me">
              {link.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
