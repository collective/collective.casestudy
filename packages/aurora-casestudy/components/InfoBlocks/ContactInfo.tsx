import { useTranslation } from 'react-i18next';
import type { Organization } from '@plone-collective/casestudy';
import InfoBox from '../InfoBox/InfoBox';

export interface ContactInfoProps {
  content: Pick<
    Organization,
    'contact_name' | 'contact_email' | 'contact_phone'
  >;
  className?: string;
}

/** The contact of an organization, or nothing without one. */
export default function ContactInfo({ content, className }: ContactInfoProps) {
  const { t } = useTranslation();
  const { contact_name, contact_email, contact_phone } = content ?? {};
  if (!(contact_name || contact_email || contact_phone)) return null;

  return (
    <InfoBox
      name="contact"
      title={t('casestudy.contact')}
      className={className}
    >
      {contact_name && (
        <span className="contactLine contactName">{contact_name}</span>
      )}
      {contact_email && (
        <span className="contactLine contactEmail">
          <a href={`mailto:${contact_email}`}>{contact_email}</a>
        </span>
      )}
      {contact_phone && (
        <span className="contactLine contactPhone">{contact_phone}</span>
      )}
    </InfoBox>
  );
}
