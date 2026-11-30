import React from 'react';
import { defineMessages, useIntl } from 'react-intl';
import InfoBox from '@plone-collective/volto-casestudy/components/InfoBlocks/InfoBox/InfoBox';
import type { CaseStudy } from '@plone-collective/volto-casestudy/types/content';
import './country-info.scss';

export interface CountryInfoProps {
  /** Anything with a `country` term -- a case study, for instance. */
  content: Pick<CaseStudy, 'country'>;
  /** Extra classes for the container. */
  className?: string;
}

const messages = defineMessages({
  country: {
    id: 'case_study_country',
    defaultMessage: 'Country',
  },
});

export const CountryInfo = ({ content, className }: CountryInfoProps) => {
  const intl = useIntl();
  const country = content?.country;
  if (!country) return null;

  return (
    <InfoBox
      name="country"
      title={intl.formatMessage(messages.country)}
      className={className}
    >
      <span className={`countryLine country ${country.token}`}>
        {country.title || country.token}
      </span>
    </InfoBox>
  );
};

export default CountryInfo;
