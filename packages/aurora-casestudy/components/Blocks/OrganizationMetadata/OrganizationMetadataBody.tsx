import { useTranslation } from 'react-i18next';
import { getWebsiteUrl, type Organization } from '@plone-collective/casestudy';
import PreviewImage from '../../PreviewImage/PreviewImage';

export interface OrganizationMetadataBodyProps {
  /** The organization the block shows. */
  content: Organization;
}

/**
 * The metadata of an organization: its logo, contact, country, size, web
 * site and subjects, each under its heading, when it has a value.
 */
export default function OrganizationMetadataBody({
  content,
}: OrganizationMetadataBodyProps) {
  const { t } = useTranslation();
  // An organization has no `remoteUrl`: its site is in `social_links`.
  const websiteUrl = getWebsiteUrl(content.social_links);
  const rows: [string, string, React.ReactNode][] = [];
  if (content.contact_name)
    rows.push([
      'contact-person',
      t('casestudy.contactPerson'),
      content.contact_name,
    ]);
  if (content.contact_email)
    rows.push([
      'contact-email',
      t('casestudy.contactEmail'),
      <a key="email" href={`mailto:${content.contact_email}`}>
        {content.contact_email}
      </a>,
    ]);
  if (content.contact_phone)
    rows.push([
      'contact-phone',
      t('casestudy.contactPhone'),
      content.contact_phone,
    ]);
  if (content.country)
    rows.push([
      'country',
      t('casestudy.country'),
      content.country.title || content.country.token,
    ]);
  if (content.organization_size)
    rows.push([
      'organization-size',
      t('casestudy.organizationSize'),
      content.organization_size.title || content.organization_size.token,
    ]);
  if (websiteUrl)
    rows.push([
      'website',
      t('casestudy.website'),
      <a key="site" href={websiteUrl} target="_blank" rel="noopener noreferrer">
        {t('casestudy.visitWebsite')}
      </a>,
    ]);

  return (
    <aside className="organization-metadata-block">
      {content.preview_image_link && (
        <div className="company-logo">
          <PreviewImage
            link={content.preview_image_link}
            caption={
              content.preview_caption_link ||
              t('casestudy.logo', { title: content.title })
            }
          />
        </div>
      )}
      <dl className="organization-metadata">
        {rows.map(([name, label, value]) => (
          <div key={name} className={`metadata-row ${name}`}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
        {Boolean(content.subjects?.length) && (
          <div className="metadata-row subjects">
            <dt>{t('casestudy.what')}</dt>
            {content.subjects?.map((subject) => (
              <dd key={subject}>{subject}</dd>
            ))}
          </div>
        )}
      </dl>
    </aside>
  );
}
