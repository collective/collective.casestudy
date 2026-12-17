import type { OrganizationSummary } from '@plone-collective/casestudy';
import { cx } from '../../helpers/cx';
import OrganizationLink from '../OrganizationLink/OrganizationLink';

export interface OrganizationListProps {
  items: OrganizationSummary[];
  /** Show each organization's logo, or its name when it has none. */
  showLogo?: boolean;
  className?: string;
}

/** Related organizations, as a row of links that wraps. */
export default function OrganizationList({
  items,
  showLogo = true,
  className,
}: OrganizationListProps) {
  return (
    <div className={cx('organization-list', className)}>
      {items.map((item) => (
        <OrganizationLink key={item['@id']} item={item} showLogo={showLogo} />
      ))}
    </div>
  );
}
