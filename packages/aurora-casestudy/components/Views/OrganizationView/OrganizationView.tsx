import type { ReactNode } from 'react';
import { useLocation } from 'react-router';
import config from '@plone/registry';
import SlotRenderer from '@plone/layout/slots/SlotRenderer';
import type { Content } from '@plone/types';
import type { Organization } from '@plone-collective/casestudy';
import { usePageContent } from '../../../helpers/content';
import { ORGANIZATION_FOOTER_SLOT } from '../../../config/slots';
import OrganizationHeader from '../../OrganizationHeader/OrganizationHeader';
import OrganizationInfo from '../../OrganizationInfo/OrganizationInfo';

export interface OrganizationViewBodyProps {
  content: Organization;
  /** What goes at the foot of the page: the `organizationFooter` slot. */
  footer?: ReactNode;
}

/** An organization's page: its header, address and industry, then the footer. */
export function OrganizationViewBody({
  content,
  footer,
}: OrganizationViewBodyProps) {
  return (
    <div id="page-document" className="view-wrapper organization-view">
      <div className="mainWrapper">
        <OrganizationHeader content={content} />
        <OrganizationInfo content={content} />
      </div>
      {footer}
    </div>
  );
}

/**
 * The view of an `Organization`. A provider whose listing is public gets the
 * `providerView` layout, and `ProviderView` instead. The case studies come
 * from the `organizationFooter` slot.
 */
export default function OrganizationView() {
  const content = usePageContent<Organization>();
  const location = useLocation();
  const Container = config.getComponent('Container').component!;
  if (!content) return null;

  return (
    <Container width="default">
      <OrganizationViewBody
        content={content}
        footer={
          <SlotRenderer
            name={ORGANIZATION_FOOTER_SLOT}
            content={content as unknown as Content}
            location={location}
          />
        }
      />
    </Container>
  );
}
