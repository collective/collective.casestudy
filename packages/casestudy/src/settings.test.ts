import { describe, expect, it } from 'vitest';
import {
  CASESTUDY_SETTINGS,
  METADATA_SECTIONS,
  mergeCaseStudySettings,
  resolveCaseStudySettings,
  resolveOrder,
  resolveOrganizationDisplay,
  resolveStartFormat,
} from './settings';

describe('resolveOrder', () => {
  it('uses the default order when the value is not a list', () => {
    expect(resolveOrder(undefined)).toEqual([...METADATA_SECTIONS]);
    expect(resolveOrder('industry')).toEqual([...METADATA_SECTIONS]);
  });

  it('keeps the known sections once, in the configured order', () => {
    expect(resolveOrder(['start', 'nope', 'industry', 'start'])).toEqual([
      'start',
      'industry',
    ]);
  });

  it('keeps an empty list, which hides every section', () => {
    expect(resolveOrder([])).toEqual([]);
  });
});

describe('resolveStartFormat and resolveOrganizationDisplay', () => {
  it('keep a known value', () => {
    expect(resolveStartFormat('date')).toBe('date');
    expect(resolveOrganizationDisplay('name', 'logo')).toBe('name');
  });

  it('fall back on an unknown value', () => {
    expect(resolveStartFormat('month')).toBe('year');
    expect(resolveOrganizationDisplay('icon', 'logo')).toBe('logo');
  });
});

describe('resolveCaseStudySettings', () => {
  it('returns the defaults without settings', () => {
    expect(resolveCaseStudySettings(undefined)).toEqual(CASESTUDY_SETTINGS);
  });

  it('checks each configured value', () => {
    expect(
      resolveCaseStudySettings({
        metadata: {
          order: ['country', 'bogus'],
          startFormat: 'date',
          organizationsDisplay: 'name',
          providersDisplay: 'bogus',
        },
      }),
    ).toEqual({
      metadata: {
        order: ['country'],
        startFormat: 'date',
        organizationsDisplay: 'name',
        providersDisplay: 'logo',
      },
    });
  });
});

describe('mergeCaseStudySettings', () => {
  it('keeps what a project set, over the defaults', () => {
    const merged = mergeCaseStudySettings({ metadata: { startFormat: 'date' } });
    expect(merged.metadata.startFormat).toBe('date');
    expect(merged.metadata.order).toEqual([...METADATA_SECTIONS]);
  });

  it('copies the default order', () => {
    const merged = mergeCaseStudySettings(undefined);
    merged.metadata.order.pop();
    expect(CASESTUDY_SETTINGS.metadata.order).toHaveLength(
      METADATA_SECTIONS.length,
    );
  });
});
