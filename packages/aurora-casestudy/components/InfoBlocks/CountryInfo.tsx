import { useTranslation } from 'react-i18next';
import type { CaseStudy } from '@plone-collective/casestudy';
import InfoBox from '../InfoBox/InfoBox';

export interface CountryInfoProps {
  /** Anything with a `country` term, such as a case study. */
  content: Pick<CaseStudy, 'country'>;
  className?: string;
}

/** The country of a case study, or nothing without one. */
export default function CountryInfo({ content, className }: CountryInfoProps) {
  const { t } = useTranslation();
  const country = content?.country;
  if (!country) return null;

  return (
    <InfoBox
      name="country"
      title={t('casestudy.country')}
      className={className}
    >
      <span className={`countryLine country ${country.token}`}>
        {country.title || country.token}
      </span>
    </InfoBox>
  );
}
