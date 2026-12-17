import { useTranslation } from 'react-i18next';
import type { Organization } from '@plone-collective/casestudy';
import InfoBox from '../InfoBox/InfoBox';

export interface IndustryInfoProps {
  /** Anything with an `industry` term: an organization or a case study. */
  content: Pick<Organization, 'industry'>;
  className?: string;
}

/** The industry of an organization or a case study, or nothing without one. */
export default function IndustryInfo({
  content,
  className,
}: IndustryInfoProps) {
  const { t } = useTranslation();
  const industry = content?.industry;
  if (!industry) return null;

  return (
    <InfoBox
      name="industry"
      title={t('casestudy.industry')}
      className={className}
    >
      <span className={`industryLine industry ${industry.token}`}>
        {industry.title || industry.token}
      </span>
    </InfoBox>
  );
}
