import { useTranslation } from 'react-i18next';
import type { Organization } from '@plone-collective/casestudy';
import InfoBox from '../InfoBox/InfoBox';

export interface AddressInfoProps {
  content: Pick<
    Organization,
    'address' | 'address_2' | 'city' | 'state' | 'postal_code' | 'country'
  >;
  className?: string;
}

/** The address of an organization, or nothing without one. */
export default function AddressInfo({ content, className }: AddressInfoProps) {
  const { t } = useTranslation();
  const { address, address_2, city, state, postal_code, country } =
    content ?? {};
  if (!(address || address_2 || city || state || postal_code || country)) {
    return null;
  }

  return (
    <InfoBox
      name="address"
      title={t('casestudy.address')}
      className={className}
    >
      {address && <span className="addressLine address">{address}</span>}
      {address_2 && <span className="addressLine address-2">{address_2}</span>}
      {city && <span className="addressInline city">{city}</span>}
      {state && <span className="addressInline state">{state}</span>}
      {postal_code && (
        <span className="addressInline postal-code">{postal_code}</span>
      )}
      {country && (
        <span className="addressLine address">
          <span className={`country ${country.token}`}>
            {country.title || country.token}
          </span>
        </span>
      )}
    </InfoBox>
  );
}
