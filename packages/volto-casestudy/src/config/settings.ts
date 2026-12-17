import type { ConfigType } from '@plone/registry';
import briefcaseSVG from '@plone/volto/icons/briefcase.svg';
import homeSVG from '@plone/volto/icons/home.svg';
import showcaseSVG from '@plone/volto/icons/showcase.svg';
import {
  METADATA_SECTIONS,
  type CaseStudySettings,
} from '@plone-collective/volto-casestudy/types/settings';

/**
 * Configlet id from the backend's `controlpanel.xml`, which is also the last
 * segment of the panel's route (`/controlpanel/case_study`) and the key
 * Volto looks its icon up under.
 */
export const CONTROLPANEL_ID = 'case_study';

/**
 * Icons for the content types this add-on installs, keyed by portal type.
 *
 * Volto's `getContentIcon` falls back to the generic folder or file icon for
 * any type missing here, which is what the contents view, the object browser
 * and the relation widget showed for both types before.
 */
export const CONTENT_ICONS = {
  CaseStudy: showcaseSVG,
  Organization: homeSVG,
};

/**
 * Colours for the workflow states and transitions this add-on installs.
 *
 * Volto paints the state dot as an *inline* style read from
 * `config.settings.workflowMapping`, so these cannot come from a stylesheet.
 * Two helpers consume the map and key off different things: the current state
 * keys on the state id, the dropdown options key on the transition id, so both
 * sets are listed. Anything missing falls back to black.
 *
 * `pending` is deliberately absent — Volto already colours it, and these keys
 * are global across every workflow in the site.
 */
export const WORKFLOW_MAPPING = {
  // States, read by `getCurrentStateMapping` off `state.id`.
  created: { value: 'created', color: '#826a6a' },
  listed: { value: 'listed', color: '#007bc1' },
  verified: { value: 'verified', color: '#07461c' },
  archived: { value: 'archived', color: '#767676' },
  // Transitions, read by `getWorkflowOptions` off the last segment of the
  // transition URL. `value` names the state the transition leads to.
  review: { value: 'pending', color: '#f6a808' },
  list: { value: 'listed', color: '#007bc1' },
  verify: { value: 'verified', color: '#07461c' },
  unverify: { value: 'listed', color: '#007bc1' },
  archive: { value: 'archived', color: '#767676' },
};

/**
 * Defaults of `config.settings.casestudy`. A project changes them in its own
 * config, which runs after this add-on's:
 *
 *     config.settings.casestudy.metadata.startFormat = 'date';
 *     config.settings.casestudy.metadata.order = ['industry', 'start'];
 */
export const CASESTUDY_SETTINGS: CaseStudySettings = {
  metadata: {
    order: [...METADATA_SECTIONS],
    startFormat: 'year',
    organizationsDisplay: 'logo',
    providersDisplay: 'logo',
  },
};

export default function install(config: ConfigType) {
  // Without an entry Volto draws its generic placeholder, and this add-on's
  // panel reads as the one thing in the listing that did not finish
  // installing. A briefcase, matching the `string:briefcase` the classic UI
  // resolves from the same profile, so both interfaces show the same icon.
  config.settings.controlPanelsIcons = {
    ...config.settings.controlPanelsIcons,
    [CONTROLPANEL_ID]: briefcaseSVG,
  };

  config.settings.contentIcons = {
    ...config.settings.contentIcons,
    ...CONTENT_ICONS,
  };

  // Both workflows of the chain render through Volto's own mapping helpers —
  // the additional `provider_workflow` selector included, since
  // volto-multiworkflow's shadowed Workflow component delegates to them.
  // `@plone/types` declares the map as `unknown`.
  config.settings.workflowMapping = {
    ...(config.settings.workflowMapping as Record<
      string,
      { value: string; color: string }
    >),
    ...WORKFLOW_MAPPING,
  };

  // A fresh copy, so a project mutating its settings in place does not
  // change the exported defaults.
  const current = config.settings.casestudy as
    | Partial<CaseStudySettings>
    | undefined;
  config.settings.casestudy = {
    ...current,
    metadata: {
      ...CASESTUDY_SETTINGS.metadata,
      order: [...CASESTUDY_SETTINGS.metadata.order],
      ...current?.metadata,
    },
  };

  return config;
}
