import type { StartFormat } from './settings';

/** A `schema.Date` as plone.restapi serializes it: `YYYY-MM-DD`. */
const ISO_DATE = /^(\d{4})-(\d{2})-(\d{2})/;

/**
 * The date a case study started using Plone, as a local date.
 *
 * The value is a calendar date without a time or a zone, so it's split by
 * hand: `new Date('2023-10-01')` reads it as midnight UTC, which is still
 * September 30 west of Greenwich.
 *
 * @param value - The `start` field of a case study.
 * @returns The date, or `null` when there is no usable date.
 */
export function parseStart(value: string | null | undefined): Date | null {
  const match = value ? ISO_DATE.exec(value) : null;
  if (!match) return null;
  const [, year, month, day] = match;
  return new Date(+year, +month - 1, +day);
}

/**
 * Format the date a case study started using Plone.
 *
 * @param value - The `start` field of a case study.
 * @param format - `year` for the year alone, `date` for the whole date.
 * @param formatDate - Formats the whole date in the current language.
 * @returns The formatted value, or `null` when there is no usable date.
 */
export function formatStart(
  value: string | null | undefined,
  format: StartFormat,
  formatDate: (date: Date) => string,
): string | null {
  const date = parseStart(value);
  if (!date) return null;
  if (format === 'year') return String(date.getFullYear()).padStart(4, '0');
  return formatDate(date);
}

/**
 * Formats a date as a long date in a language, such as "October 1, 2023".
 *
 * @param locale - A BCP 47 language tag, such as `en` or `pt-BR`.
 */
export function longDateFormatter(locale?: string): (date: Date) => string {
  const formatter = new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  return (date) => formatter.format(date);
}
