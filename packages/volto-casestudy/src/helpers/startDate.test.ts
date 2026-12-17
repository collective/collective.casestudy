import { describe, expect, it } from 'vitest';
import { createIntl } from 'react-intl';
import { formatStart } from './startDate';

const intl = createIntl({ locale: 'en' });

describe('formatStart', () => {
  it('shows the year alone', () => {
    expect(formatStart('2023-10-01', 'year', intl)).toBe('2023');
  });

  it('shows the whole date in the current locale', () => {
    expect(formatStart('2023-10-01', 'date', intl)).toBe('October 1, 2023');
  });

  it('keeps the calendar day, whatever the time zone', () => {
    // Parsed as UTC midnight, 2024-01-01 is still 2023 west of Greenwich.
    expect(formatStart('2024-01-01', 'year', intl)).toBe('2024');
    expect(formatStart('2024-01-01', 'date', intl)).toBe('January 1, 2024');
  });

  it('follows the locale', () => {
    const ptBR = createIntl({ locale: 'pt-BR' });
    expect(formatStart('2023-10-01', 'date', ptBR)).toBe(
      '1 de outubro de 2023',
    );
  });

  it.each([null, undefined, '', 'yesterday'])(
    'returns null for %j',
    (value) => {
      expect(formatStart(value, 'year', intl)).toBeNull();
    },
  );
});
