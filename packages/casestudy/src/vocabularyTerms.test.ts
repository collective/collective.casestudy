import { describe, expect, it } from 'vitest';
import { fromRows, termFromEntry, toRows } from './vocabularyTerms';

describe('termFromEntry', () => {
  it('reads the object form', () => {
    expect(termFromEntry({ token: 'gov', title: 'Government' })).toEqual({
      token: 'gov',
      title: 'Government',
    });
    expect(termFromEntry({ token: 'gov' })).toEqual({
      token: 'gov',
      title: 'gov',
    });
  });

  it('reads the legacy string form', () => {
    expect(termFromEntry('gov|Government')).toEqual({
      token: 'gov',
      title: 'Government',
    });
    expect(termFromEntry('gov')).toEqual({ token: 'gov', title: 'gov' });
  });

  it('drops an entry without a token', () => {
    expect(termFromEntry('|Government')).toBeUndefined();
    expect(termFromEntry({ title: 'Government' })).toBeUndefined();
    expect(termFromEntry(42)).toBeUndefined();
  });
});

describe('rows', () => {
  it('keeps an unfinished row, with a positional id', () => {
    expect(toRows([{ token: 'gov', title: 'Government' }, {}])).toEqual([
      { '@id': '0', token: 'gov', title: 'Government' },
      { '@id': '1', token: '', title: '' },
    ]);
  });

  it('drops the id when it stores the rows', () => {
    expect(fromRows([{ '@id': '0', token: 'gov', title: 'Government' }])).toEqual(
      [{ token: 'gov', title: 'Government' }],
    );
  });

  it('reads anything but a list as no rows', () => {
    expect(toRows(null)).toEqual([]);
    expect(fromRows('gov')).toEqual([]);
  });
});
