import type { Organization } from '@plone-collective/casestudy';
import CaseStudies from './CaseStudies';

/**
 * The case studies of an organization, in the `organizationFooter` slot.
 * The slot's predicate decides whether it renders at all.
 */
export default function CaseStudiesSlot({ content }: { content?: unknown }) {
  return (
    <CaseStudies
      case_studies={(content as Organization | undefined)?.case_studies}
      full
    />
  );
}
