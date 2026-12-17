import { useTranslation } from 'react-i18next';
import type { Organization } from '@plone-collective/casestudy';
import InfoBox from '../InfoBox/InfoBox';

export interface ServicesInfoProps {
  content: Pick<Organization, 'services'>;
  className?: string;
}

/** The services a provider offers, as a list, or nothing without any. */
export default function ServicesInfo({
  content,
  className,
}: ServicesInfoProps) {
  const { t } = useTranslation();
  const services = content?.services ?? [];
  if (services.length === 0) return null;

  return (
    <InfoBox
      name="services"
      title={t('casestudy.services')}
      as="ul"
      className={className}
    >
      {services.map((service) => (
        <li key={service.token} className={`service-item ${service.token}`}>
          {service.title || service.token}
        </li>
      ))}
    </InfoBox>
  );
}
