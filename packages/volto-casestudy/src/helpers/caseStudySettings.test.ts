import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import config from '@plone/volto/registry';
import { CASESTUDY_SETTINGS } from '../config/settings';
import { METADATA_SECTIONS } from '../types/settings';
import {
  getCaseStudySettings,
  resolveOrder,
  resolveOrganizationDisplay,
  resolveStartFormat,
} from './caseStudySettings';

describe('resolveOrder', () => {
  it('keeps a valid order as it is', () => {
    expect(resolveOrder(['start', 'industry'])).toEqual(['start', 'industry']);
  });

  it('drops unknown sections', () => {
    expect(resolveOrder(['industry', 'weather', 42])).toEqual(['industry']);
  });

  it('keeps the first of a repeated section', () => {
    expect(resolveOrder(['country', 'industry', 'country'])).toEqual([
      'country',
      'industry',
    ]);
  });

  it('keeps an empty list, which hides every section', () => {
    expect(resolveOrder([])).toEqual([]);
  });

  it.each([undefined, null, 'industry', { industry: true }])(
    'falls back to the default order for %j',
    (value) => {
      expect(resolveOrder(value)).toEqual(CASESTUDY_SETTINGS.metadata.order);
    },
  );

  it('returns a copy of the default order', () => {
    expect(resolveOrder(undefined)).not.toBe(CASESTUDY_SETTINGS.metadata.order);
  });
});

describe('resolveStartFormat', () => {
  it.each(['year', 'date'])('keeps %s', (value) => {
    expect(resolveStartFormat(value)).toBe(value);
  });

  it.each([undefined, 'month', 1])('falls back to year for %j', (value) => {
    expect(resolveStartFormat(value)).toBe('year');
  });
});

describe('resolveOrganizationDisplay', () => {
  it.each(['logo', 'name'])('keeps %s', (value) => {
    expect(resolveOrganizationDisplay(value, 'logo')).toBe(value);
  });

  it.each([undefined, 'title', true])(
    'falls back to the given default for %j',
    (value) => {
      expect(resolveOrganizationDisplay(value, 'name')).toBe('name');
    },
  );
});

describe('getCaseStudySettings', () => {
  let saved: unknown;

  beforeEach(() => {
    saved = config.settings.casestudy;
  });

  afterEach(() => {
    config.settings.casestudy = saved;
  });

  it('uses the defaults when nothing is configured', () => {
    delete config.settings.casestudy;
    expect(getCaseStudySettings()).toEqual(CASESTUDY_SETTINGS);
  });

  it('shows every section by default, country and start included', () => {
    delete config.settings.casestudy;
    expect(getCaseStudySettings().metadata.order).toEqual([
      ...METADATA_SECTIONS,
    ]);
  });

  it('reads what a project configured', () => {
    const metadata = {
      order: ['start', 'industry'],
      startFormat: 'date',
      organizationsDisplay: 'name',
      providersDisplay: 'logo',
    };
    config.settings.casestudy = { metadata };
    expect(getCaseStudySettings()).toEqual({ metadata });
  });

  it('shows logos for organizations and providers by default', () => {
    delete config.settings.casestudy;
    const { metadata } = getCaseStudySettings();
    expect(metadata.organizationsDisplay).toBe('logo');
    expect(metadata.providersDisplay).toBe('logo');
  });

  it('sets organizations and providers independently', () => {
    config.settings.casestudy = { metadata: { providersDisplay: 'name' } };
    const { metadata } = getCaseStudySettings();
    expect(metadata.organizationsDisplay).toBe('logo');
    expect(metadata.providersDisplay).toBe('name');
  });

  it('completes a partial configuration with the defaults', () => {
    config.settings.casestudy = { metadata: { startFormat: 'date' } };
    expect(getCaseStudySettings().metadata.order).toEqual(
      CASESTUDY_SETTINGS.metadata.order,
    );
  });
});
