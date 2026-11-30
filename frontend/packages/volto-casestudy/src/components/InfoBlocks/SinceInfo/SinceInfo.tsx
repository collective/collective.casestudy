import React from 'react';
import { defineMessages, useIntl } from 'react-intl';
import InfoBox from '@plone-collective/volto-casestudy/components/InfoBlocks/InfoBox/InfoBox';
import { formatStart } from '@plone-collective/volto-casestudy/helpers/startDate';
import type { CaseStudy } from '@plone-collective/volto-casestudy/types/content';
import type { StartFormat } from '@plone-collective/volto-casestudy/types/settings';
import './since-info.scss';

export interface SinceInfoProps {
  /** Anything with a `start` date -- a case study, for instance. */
  content: Pick<CaseStudy, 'start'>;
  /** `year` for the year alone, `date` for the whole date. */
  format: StartFormat;
  /** Extra classes for the container. */
  className?: string;
}

const messages = defineMessages({
  since: {
    id: 'case_study_since',
    defaultMessage: 'Since',
  },
});

/** The date a case study started using Plone, under a "Since" heading. */
export const SinceInfo = ({ content, format, className }: SinceInfoProps) => {
  const intl = useIntl();
  const value = formatStart(content?.start, format, intl);
  if (!value) return null;

  return (
    <InfoBox
      name="start"
      title={intl.formatMessage(messages.since)}
      className={className}
    >
      <time className="startLine" dateTime={content.start ?? undefined}>
        {value}
      </time>
    </InfoBox>
  );
};

export default SinceInfo;
