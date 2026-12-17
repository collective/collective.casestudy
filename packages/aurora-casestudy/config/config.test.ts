import { describe, expect, it, vi } from 'vitest';
import config from '@plone/registry';
import type { ConfigType } from '@plone/registry';
import install from '../index';

// The routes module imports Aurora's server middleware: the registry only
// keeps the route's file name.
vi.mock('@plone/aurora/app/middleware.server', () => ({}));

function freshConfig() {
  config.set('settings', {});
  config.set('blocks', { blocksConfig: {}, initialBlocks: {} } as never);
  config.set('views', { contentTypesViews: {}, layoutViews: {} } as never);
  config.set('widgets', { widget: {} } as never);
  return config as ConfigType;
}

describe('install', () => {
  const registry = install(freshConfig());

  it('registers the views, the provider layout first', () => {
    expect(Object.keys(registry.views.contentTypesViews)).toEqual([
      'CaseStudy',
      'Organization',
    ]);
    expect(Object.keys(registry.views.layoutViews)).toEqual(['providerView']);
  });

  it('registers the blocks, and the document of a new case study', () => {
    expect(Object.keys(registry.blocks.blocksConfig)).toEqual([
      'case_study_metadata',
      'organization_metadata',
    ]);
    expect(registry.blocks.initialBlocks.CaseStudy).toEqual([
      { type: 'title', children: [{ text: '' }] },
      {
        type: 'ploneBlock',
        '@type': 'case_study_metadata',
        children: [{ text: '' }],
      },
      { type: 'p', children: [{ text: '' }] },
    ]);
  });

  it('installs the settings with their defaults', () => {
    expect(registry.settings.casestudy?.metadata.startFormat).toBe('year');
  });

  it('registers the widget of the vocabularies', () => {
    expect(registry.widgets.widget.vocabulary_terms).toBeTypeOf('function');
  });

  it('fills the footer slot of an organization with its case studies', () => {
    const study = { '@id': '/cs', title: 'Case' };
    const slot = (content: unknown) =>
      registry.getSlot('organizationFooter', {
        content,
        location: { pathname: '/' },
      } as never);
    expect(slot({ case_studies: { received: [study] } })).toHaveLength(1);
    expect(slot({ case_studies: {} })).toEqual([]);
  });

  it('keeps the settings a project set before', () => {
    const fresh = freshConfig();
    fresh.settings.casestudy = {
      metadata: { startFormat: 'date' },
    } as never;
    expect(install(fresh).settings.casestudy?.metadata).toMatchObject({
      startFormat: 'date',
      organizationsDisplay: 'logo',
    });
  });
});
