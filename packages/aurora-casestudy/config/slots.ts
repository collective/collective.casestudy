import type { ConfigType } from '@plone/registry';
import { hasCaseStudies, type Organization } from '@plone-collective/casestudy';
import CaseStudiesSlot from '../components/CaseStudies/CaseStudiesSlot';

/**
 * The slot at the foot of both organization views. A site can add its own
 * components to it, or replace the case studies.
 */
export const ORGANIZATION_FOOTER_SLOT = 'organizationFooter';

/** The name of the add-on's component in that slot. */
export const CASE_STUDIES_COMPONENT = 'caseStudies';

export default function install(config: ConfigType) {
  config.registerSlotComponent({
    slot: ORGANIZATION_FOOTER_SLOT,
    name: CASE_STUDIES_COMPONENT,
    component: CaseStudiesSlot,
    predicates: [
      ({ content }: { content?: unknown }) =>
        hasCaseStudies(content as Organization | undefined),
    ],
  });

  return config;
}
