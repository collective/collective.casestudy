/**
 * Shape of `config.settings.casestudy`, the frontend settings of this add-on.
 *
 * `@plone/types` declares `config.settings` with an `unknown` index, so the
 * value is read through `getCaseStudySettings` in `helpers/caseStudySettings`,
 * which checks it and falls back to the defaults in `config/settings`.
 */

/** The sections of the CaseStudyMetadata block, one box each. */
export const METADATA_SECTIONS = [
  'organizations',
  'providers',
  'industry',
  'country',
  'start',
  'usages',
  'versions',
  'website',
  'subjects',
] as const;

export type MetadataSection = (typeof METADATA_SECTIONS)[number];

/**
 * How the date a case study started using Plone is shown: `year` alone
 * ("2023") or the whole `date` ("October 1, 2023", in the current locale).
 */
export type StartFormat = 'year' | 'date';

export const START_FORMATS: readonly StartFormat[] = ['year', 'date'];

/**
 * How a related organization is shown: its `logo`, falling back to the name
 * when it has none, or always its `name`.
 */
export type OrganizationDisplay = 'logo' | 'name';

export const ORGANIZATION_DISPLAYS: readonly OrganizationDisplay[] = [
  'logo',
  'name',
];

export interface CaseStudyMetadataSettings {
  /**
   * The sections the block shows, in this order. A section left out is
   * never shown, even when the case study has a value for it.
   */
  order: MetadataSection[];
  /** How the `start` section shows its date. */
  startFormat: StartFormat;
  /** How the `organizations` section shows each organization. */
  organizationsDisplay: OrganizationDisplay;
  /** How the `providers` section shows each provider. */
  providersDisplay: OrganizationDisplay;
}

export interface CaseStudySettings {
  metadata: CaseStudyMetadataSettings;
}
