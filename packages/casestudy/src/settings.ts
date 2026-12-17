/**
 * The frontend settings of the add-ons, `config.settings.casestudy`, and how
 * to read them. A project changes them in its own configuration, which runs
 * after the add-on's:
 *
 *     config.settings.casestudy.metadata.startFormat = 'date';
 *     config.settings.casestudy.metadata.order = ['industry', 'start'];
 */

/** The sections of the case study metadata block, one box each. */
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
 * How the date a case study started using Plone is shown: the `year` alone
 * ("2023"), or the whole `date` ("October 1, 2023", in the current language).
 */
export type StartFormat = 'year' | 'date';

export const START_FORMATS: readonly StartFormat[] = ['year', 'date'];

/**
 * How a related organization is shown: its `logo`, or its name when it has
 * none, or always its `name`.
 */
export type OrganizationDisplay = 'logo' | 'name';

export const ORGANIZATION_DISPLAYS: readonly OrganizationDisplay[] = [
  'logo',
  'name',
];

export interface CaseStudyMetadataSettings {
  /** The sections the block shows, in this order. */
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

/** The defaults of `config.settings.casestudy`. */
export const CASESTUDY_SETTINGS: CaseStudySettings = {
  metadata: {
    order: [...METADATA_SECTIONS],
    startFormat: 'year',
    organizationsDisplay: 'logo',
    providersDisplay: 'logo',
  },
};

function isSection(value: unknown): value is MetadataSection {
  return (METADATA_SECTIONS as readonly unknown[]).includes(value);
}

function isStartFormat(value: unknown): value is StartFormat {
  return (START_FORMATS as readonly unknown[]).includes(value);
}

function isOrganizationDisplay(value: unknown): value is OrganizationDisplay {
  return (ORGANIZATION_DISPLAYS as readonly unknown[]).includes(value);
}

/**
 * Keep the known sections of a configured order, each once.
 *
 * @param value - `metadata.order` as a project configured it.
 * @returns The usable sections, or the default order when `value` is not a
 *   list. An empty list is kept: it hides every section.
 */
export function resolveOrder(value: unknown): MetadataSection[] {
  if (!Array.isArray(value)) return [...CASESTUDY_SETTINGS.metadata.order];
  return Array.from(new Set(value.filter(isSection)));
}

/**
 * @param value - `metadata.startFormat` as a project configured it.
 * @returns A known format, or the default one.
 */
export function resolveStartFormat(value: unknown): StartFormat {
  return isStartFormat(value) ? value : CASESTUDY_SETTINGS.metadata.startFormat;
}

/**
 * @param value - `metadata.organizationsDisplay` or
 *   `metadata.providersDisplay` as a project configured it.
 * @param fallback - The default of that setting.
 * @returns A known display, or `fallback`.
 */
export function resolveOrganizationDisplay(
  value: unknown,
  fallback: OrganizationDisplay,
): OrganizationDisplay {
  return isOrganizationDisplay(value) ? value : fallback;
}

/**
 * Check the settings a project configured, and complete them with the
 * defaults.
 *
 * @param settings - `config.settings.casestudy`, in any shape.
 * @returns Settings the components can use as they are.
 */
export function resolveCaseStudySettings(settings: unknown): CaseStudySettings {
  const metadata =
    ((settings as { metadata?: unknown } | null | undefined)?.metadata as
      | Record<string, unknown>
      | undefined) ?? {};
  const defaults = CASESTUDY_SETTINGS.metadata;
  return {
    metadata: {
      order: resolveOrder(metadata.order),
      startFormat: resolveStartFormat(metadata.startFormat),
      organizationsDisplay: resolveOrganizationDisplay(
        metadata.organizationsDisplay,
        defaults.organizationsDisplay,
      ),
      providersDisplay: resolveOrganizationDisplay(
        metadata.providersDisplay,
        defaults.providersDisplay,
      ),
    },
  };
}

/**
 * The settings to install: the defaults, under what a project already set.
 * A fresh copy, so a project that changes its settings in place doesn't
 * change the defaults.
 *
 * @param current - `config.settings.casestudy` before the add-on installs.
 */
export function mergeCaseStudySettings(current: unknown): CaseStudySettings {
  const existing = (current ?? {}) as Partial<CaseStudySettings>;
  return {
    ...existing,
    metadata: {
      ...CASESTUDY_SETTINGS.metadata,
      order: [...CASESTUDY_SETTINGS.metadata.order],
      ...existing.metadata,
    },
  };
}
