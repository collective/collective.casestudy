import config from '@plone/volto/registry';
import { CASESTUDY_SETTINGS } from '@plone-collective/volto-casestudy/config/settings';
import {
  METADATA_SECTIONS,
  ORGANIZATION_DISPLAYS,
  START_FORMATS,
  type CaseStudySettings,
  type MetadataSection,
  type OrganizationDisplay,
  type StartFormat,
} from '@plone-collective/volto-casestudy/types/settings';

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
 * Resolve the stored start format.
 *
 * @param value - `metadata.startFormat` as a project configured it.
 * @returns A known format, or the default one.
 */
export function resolveStartFormat(value: unknown): StartFormat {
  return isStartFormat(value) ? value : CASESTUDY_SETTINGS.metadata.startFormat;
}

/**
 * Resolve how a list of related organizations is shown.
 *
 * @param value - `metadata.organizationsDisplay` or
 *   `metadata.providersDisplay` as a project configured it.
 * @param fallback - The default for that setting.
 * @returns A known display, or `fallback`.
 */
export function resolveOrganizationDisplay(
  value: unknown,
  fallback: OrganizationDisplay,
): OrganizationDisplay {
  return isOrganizationDisplay(value) ? value : fallback;
}

/**
 * Read `config.settings.casestudy`, checked and completed with the defaults.
 *
 * Read on every call rather than once, so a project's config -- applied
 * after this add-on's -- is always what counts.
 *
 * @returns The add-on settings.
 */
export function getCaseStudySettings(): CaseStudySettings {
  const settings = config.settings?.casestudy as
    | { metadata?: Record<string, unknown> }
    | undefined;
  const metadata = settings?.metadata ?? {};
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
