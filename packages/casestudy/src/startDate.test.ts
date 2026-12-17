import { describe, expect, it } from 'vitest';
import { formatStart, longDateFormatter, parseStart } from './startDate';

describe('parseStart', () => {
  it('reads the date as a local date', () => {
    const date = parseStart('2023-10-01');
    expect([date?.getFullYear(), date?.getMonth(), date?.getDate()]).toEqual([
      2023, 9, 1,
    ]);
  });

  it('returns null without a usable date', () => {
    expect(parseStart(null)).toBeNull();
    expect(parseStart('October 2023')).toBeNull();
  });
});

describe('formatStart', () => {
  const formatDate = (date: Date) => `formatted ${date.getDate()}`;

  it('shows the year alone', () => {
    expect(formatStart('2023-10-01', 'year', formatDate)).toBe('2023');
  });

  it('formats the whole date', () => {
    expect(formatStart('2023-10-01', 'date', formatDate)).toBe('formatted 1');
  });

  it('returns null without a date', () => {
    expect(formatStart(undefined, 'year', formatDate)).toBeNull();
  });

  it('formats a long date in a language', () => {
    expect(longDateFormatter('en-US')(new Date(2023, 9, 1))).toBe(
      'October 1, 2023',
    );
  });
});
