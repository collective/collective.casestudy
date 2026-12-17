import { Link } from 'react-router';
import {
  getSummaryImageSource,
  hasSummaryImage,
  type OrganizationSummary,
} from '@plone-collective/casestudy';
import { cx } from '../../helpers/cx';

export interface OrganizationLinkProps {
  /** The organization, as a relation field serializes it. */
  item: OrganizationSummary;
  /**
   * Show the organization's logo instead of its name. An organization
   * without a logo shows its name.
   */
  showLogo?: boolean;
  align?: 'left' | 'center' | 'right';
  size?: 'small' | 'medium' | 'large';
  className?: string;
}

/** A link to an organization, as its logo or its name. */
export default function OrganizationLink({
  item,
  showLogo = false,
  align,
  size,
  className,
}: OrganizationLinkProps) {
  if (!item?.['@id']) return null;
  const logo =
    showLogo && hasSummaryImage(item) ? getSummaryImageSource(item) : undefined;

  return (
    <Link
      to={item['@id']}
      title={item.title}
      className={cx(
        'organization-link',
        logo ? 'with-logo' : 'with-title',
        align && `align-${align}`,
        size && `size-${size}`,
        className,
      )}
    >
      {logo ? (
        <img
          src={logo.src}
          width={logo.width}
          height={logo.height}
          alt={item.title}
          loading="lazy"
          decoding="async"
          className="organization-logo"
        />
      ) : (
        item.title
      )}
    </Link>
  );
}
