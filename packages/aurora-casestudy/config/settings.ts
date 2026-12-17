import type { ConfigType } from '@plone/registry';
import {
  mergeCaseStudySettings,
  type CaseStudySettings,
} from '@plone-collective/casestudy';

declare module '@plone/types' {
  export interface SettingsConfig {
    /** The settings of collective.casestudy: see `@plone-collective/casestudy`. */
    casestudy?: CaseStudySettings;
  }
}

/**
 * Installs `config.settings.casestudy`, with the defaults under what a
 * project already set. A project changes them in its own configuration:
 *
 *     config.settings.casestudy.metadata.startFormat = 'date';
 */
export default function install(config: ConfigType) {
  config.settings.casestudy = mergeCaseStudySettings(config.settings.casestudy);
  return config;
}
