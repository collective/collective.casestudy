import type { IntlShape } from 'react-intl';
import type { StartFormat } from '@plone-collective/volto-casestudy/types/settings';

/** A `schema.Date` as plone.restapi serializes it: `YYYY-MM-DD`. */
const ISO_DATE = /^(\d{4})-(\d{2})-(\d{2})/;

/**
 * Format the date a case study started using Plone.
 *
 * The value is a calendar date with no time or zone, so it is split by hand:
 * `new Date('2023-10-01')` reads it as UTC midnight, which is still
 * September 30 anywhere west of Greenwich.
 *
 * @param value - The `start` field of a case study.
 * @param format - `year` for the year alone, `date` for the whole date.
 * @param intl - Formats the whole date in the current locale.
 * @returns The formatted value, or `null` when there is no usable date.
 */
export function formatStart(
  value: string | null | undefined,
  format: StartFormat,
  intl: Pick<IntlShape, 'formatDate'>,
): string | null {
  const match = value ? ISO_DATE.exec(value) : null;
  if (!match) return null;
  const [, year, month, day] = match;
  if (format === 'year') return year;
  return intl.formatDate(new Date(+year, +month - 1, +day), {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}
