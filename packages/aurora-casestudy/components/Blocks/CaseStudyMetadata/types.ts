import type { CaseStudyMetadataLayout } from '@plone-collective/casestudy';

/** One item picked with the object browser, in `link` mode. */
export interface MetadataSource {
  '@id': string;
  title?: string;
  '@type'?: string;
}

/** The data of the `case_study_metadata` block. */
export interface CaseStudyMetadataData {
  '@type'?: string;
  /** Empty: the page the block is on. */
  case_study_source?: MetadataSource[];
  /** Unset: the default layout. */
  layout?: CaseStudyMetadataLayout;
}

/** The data of the `organization_metadata` block. */
export interface OrganizationMetadataData {
  '@type'?: string;
  /** Empty: the page the block is on. */
  organization_source?: MetadataSource[];
}
