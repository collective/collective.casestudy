import { useTranslation } from 'react-i18next';
import {
  formatStart,
  longDateFormatter,
  type CaseStudy,
  type StartFormat,
} from '@plone-collective/casestudy';
import InfoBox from '../InfoBox/InfoBox';

export interface SinceInfoProps {
  /** Anything with a `start` date, such as a case study. */
  content: Pick<CaseStudy, 'start'>;
  /** `year` for the year alone, `date` for the whole date. */
  format: StartFormat;
  className?: string;
}

/** The date a case study started using Plone, under "Since". */
export default function SinceInfo({
  content,
  format,
  className,
}: SinceInfoProps) {
  const { t, i18n } = useTranslation();
  const value = formatStart(
    content?.start,
    format,
    longDateFormatter(i18n.language),
  );
  if (!value) return null;

  return (
    <InfoBox name="start" title={t('casestudy.since')} className={className}>
      <time className="startLine" dateTime={content.start ?? undefined}>
        {value}
      </time>
    </InfoBox>
  );
}
