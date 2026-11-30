import React from 'react';
import cx from 'classnames';
import OrganizationLink from '@plone-collective/volto-casestudy/components/OrganizationLink/OrganizationLink';
import type { OrganizationSummary } from '@plone-collective/volto-casestudy/types/content';
import './organization-list.scss';

export interface OrganizationListProps {
  items: OrganizationSummary[];
  /**
   * Show each organization's logo, falling back to its name when it has
   * none. Off, every organization is shown by name.
   */
  showLogo?: boolean;
  /** Extra classes for the wrapper. */
  className?: string;
}

/** Related organizations as a wrapping row of links, logo first. */
export const OrganizationList = ({
  items,
  showLogo = true,
  className,
}: OrganizationListProps) => (
  <div className={cx('organization-list', className)}>
    {items.map((item) => (
      <OrganizationLink key={item['@id']} item={item} showLogo={showLogo} />
    ))}
  </div>
);

export default OrganizationList;
