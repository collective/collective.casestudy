import type { Organization } from '@plone-collective/casestudy';
import { cx } from '../../helpers/cx';
import AddressInfo from '../InfoBlocks/AddressInfo';
import IndustryInfo from '../InfoBlocks/IndustryInfo';

export interface OrganizationInfoProps {
  content: Organization;
  className?: string;
}

/** The address and the industry of an organization. */
export default function OrganizationInfo({
  content,
  className,
}: OrganizationInfoProps) {
  return (
    <div className={cx('organization-info', className)}>
      <div className="organizationInfoBlocks">
        <AddressInfo content={content} className="organizationInfoBlock" />
        <IndustryInfo content={content} className="organizationInfoBlock" />
      </div>
    </div>
  );
}
