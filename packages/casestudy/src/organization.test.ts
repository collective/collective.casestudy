import { describe, expect, it } from 'vitest';
import {
  formatWorkflowState,
  hasCaseStudies,
  isListedProvider,
  isVerifiedProvider,
} from './organization';

describe('providers', () => {
  it('formats a workflow state', () => {
    expect(formatWorkflowState('provider_workflow', 'listed')).toBe(
      'provider_workflow|listed',
    );
  });

  it('tells a verified provider', () => {
    expect(
      isVerifiedProvider({
        workflow_states: [
          'simple_publication_workflow|published',
          'provider_workflow|verified',
        ],
      }),
    ).toBe(true);
    expect(
      isVerifiedProvider({ workflow_states: ['provider_workflow|listed'] }),
    ).toBe(false);
    expect(isVerifiedProvider(undefined)).toBe(false);
  });

  it('tells a listed provider from its layout', () => {
    expect(isListedProvider({ layout: 'providerView' })).toBe(true);
    expect(isListedProvider({ layout: 'view' })).toBe(false);
  });
});

describe('hasCaseStudies', () => {
  const study = { '@id': '/cs', title: 'Case' };

  it('is true with a provided or a received case study', () => {
    expect(hasCaseStudies({ case_studies: { provided: [study] } })).toBe(true);
    expect(hasCaseStudies({ case_studies: { received: [study] } })).toBe(true);
  });

  it('is false without one', () => {
    expect(
      hasCaseStudies({ case_studies: { provided: [], received: [] } }),
    ).toBe(false);
    expect(hasCaseStudies({})).toBe(false);
  });
});
