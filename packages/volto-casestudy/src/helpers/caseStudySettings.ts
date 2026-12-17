import config from '@plone/volto/registry';
import {
  resolveCaseStudySettings,
  type CaseStudySettings,
} from '@plone-collective/casestudy';

export {
  resolveOrder,
  resolveOrganizationDisplay,
  resolveStartFormat,
} from '@plone-collective/casestudy';

/**
 * Read `config.settings.casestudy`, checked and completed with the defaults.
 *
 * Read on every call rather than once, so a project's config -- applied
 * after this add-on's -- is always what counts.
 *
 * @returns The add-on settings.
 */
export function getCaseStudySettings(): CaseStudySettings {
  return resolveCaseStudySettings(config.settings?.casestudy);
}
