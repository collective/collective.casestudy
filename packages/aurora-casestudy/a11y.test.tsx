import { axe } from 'jest-axe';
import { describe, expect, it } from 'vitest';
import { CASESTUDY_SETTINGS } from '@plone-collective/casestudy';
import {
  CASE_STUDY,
  CASE_STUDY_SUMMARIES,
  ORGANIZATION,
  PROVIDER,
} from './.storybook/fixtures';
import { renderWithRouter } from './testing';
import CaseStudyMetadataBody from './components/Blocks/CaseStudyMetadata/CaseStudyMetadataBody';
import OrganizationMetadataBody from './components/Blocks/OrganizationMetadata/OrganizationMetadataBody';
import CaseStudies from './components/CaseStudies/CaseStudies';
import { CaseStudyViewBody } from './components/Views/CaseStudyView/CaseStudyView';
import { OrganizationViewBody } from './components/Views/OrganizationView/OrganizationView';
import { ProviderViewBody } from './components/Views/ProviderView/ProviderView';

const CASES = {
  'the case study view': (
    <CaseStudyViewBody content={CASE_STUDY} settings={CASESTUDY_SETTINGS} />
  ),
  'the organization view': (
    <OrganizationViewBody
      content={ORGANIZATION}
      footer={<CaseStudies case_studies={ORGANIZATION.case_studies} />}
    />
  ),
  'the provider view': (
    <ProviderViewBody
      content={PROVIDER}
      footer={<CaseStudies case_studies={CASE_STUDY_SUMMARIES} />}
    />
  ),
  'the case study metadata block, compact': (
    <CaseStudyMetadataBody
      data={{ layout: 'compact' }}
      content={CASE_STUDY}
      settings={CASESTUDY_SETTINGS}
    />
  ),
  'the organization metadata block': (
    <OrganizationMetadataBody content={ORGANIZATION} />
  ),
};

describe('accessibility', () => {
  for (const [name, element] of Object.entries(CASES)) {
    it(`has no violations in ${name}`, async () => {
      const { container } = renderWithRouter(<main>{element}</main>);
      expect((await axe(container)).violations).toEqual([]);
    });
  }
});
