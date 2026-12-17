import type { Organization } from '@plone-collective/casestudy';
import { cx } from '../../helpers/cx';
import AddressInfo from '../InfoBlocks/AddressInfo';
import ContactInfo from '../InfoBlocks/ContactInfo';
import ServicesInfo from '../InfoBlocks/ServicesInfo';

export interface ProviderInfoProps {
  content: Organization;
  className?: string;
}

/** The address, the contact and the services of a provider. */
export default function ProviderInfo({
  content,
  className,
}: ProviderInfoProps) {
  return (
    <div className={cx('provider-info', className)}>
      <div className="providerInfoBlocks">
        <AddressInfo content={content} className="providerInfoBlock" />
        <ContactInfo content={content} className="providerInfoBlock" />
        <ServicesInfo content={content} className="providerInfoBlock" />
      </div>
    </div>
  );
}
