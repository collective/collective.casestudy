import type { ConfigType } from '@plone/registry';
import installBlocks from './config/blocks';
import installRoutes from './config/routes';
import installSettings from './config/settings';
import installSlots from './config/slots';
import installViews from './config/views';
import installWidgets from './config/widgets';

/**
 * Plone Aurora add-on for `collective.casestudy`: the views of `CaseStudy`
 * and `Organization`, and of a listed provider (`providerView`), the case
 * study and organization metadata blocks, the case studies of an
 * organization in the `organizationFooter` slot, the `vocabulary_terms`
 * widget of the control panel, and the `/@casestudy-content` route the
 * metadata blocks read another item through. List it after `@plone/cmsui`.
 */
export default function install(config: ConfigType) {
  installSettings(config);
  installBlocks(config);
  installViews(config);
  installSlots(config);
  installWidgets(config);
  installRoutes(config);

  return config;
}
