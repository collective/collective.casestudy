import type { ConfigType } from '@plone/registry';
import { PROVIDER_VIEW } from '@plone-collective/casestudy';
import CaseStudyView from '../components/Views/CaseStudyView/CaseStudyView';
import OrganizationView from '../components/Views/OrganizationView/OrganizationView';
import ProviderView from '../components/Views/ProviderView/ProviderView';

/**
 * The views of the content types. `providerView` is a layout view: the
 * backend reports it as the layout of a provider whose listing is public,
 * and Aurora picks a layout view before a content type view.
 */
export default function install(config: ConfigType) {
  config.views.contentTypesViews = {
    ...config.views.contentTypesViews,
    CaseStudy: CaseStudyView,
    Organization: OrganizationView,
  };
  config.views.layoutViews = {
    ...config.views.layoutViews,
    [PROVIDER_VIEW]: ProviderView,
  };

  return config;
}
