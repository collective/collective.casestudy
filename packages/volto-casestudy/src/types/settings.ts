/**
 * Shape of `config.settings.casestudy`, the frontend settings of this add-on,
 * shared with the Aurora add-on through `@plone-collective/casestudy`.
 *
 * `@plone/types` declares `config.settings` with an `unknown` index, so the
 * value is read through `getCaseStudySettings` in `helpers/caseStudySettings`,
 * which checks it and falls back to the defaults.
 */
export {
  METADATA_SECTIONS,
  ORGANIZATION_DISPLAYS,
  START_FORMATS,
} from '@plone-collective/casestudy';
export type {
  CaseStudyMetadataSettings,
  CaseStudySettings,
  MetadataSection,
  OrganizationDisplay,
  StartFormat,
} from '@plone-collective/casestudy';
