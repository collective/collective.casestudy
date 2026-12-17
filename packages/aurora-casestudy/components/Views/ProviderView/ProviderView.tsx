import type { ReactNode } from 'react';
import { useLocation } from 'react-router';
import { useTranslation } from 'react-i18next';
import config from '@plone/registry';
import SlotRenderer from '@plone/layout/slots/SlotRenderer';
import type { Content } from '@plone/types';
import {
  isVerifiedProvider,
  type Organization,
} from '@plone-collective/casestudy';
import { usePageContent } from '../../../helpers/content';
import { ORGANIZATION_FOOTER_SLOT } from '../../../config/slots';
import OrganizationHeader from '../../OrganizationHeader/OrganizationHeader';
import ProviderInfo from '../../ProviderInfo/ProviderInfo';

export interface ProviderViewBodyProps {
  content: Organization;
  /** What goes at the foot of the page: the `organizationFooter` slot. */
  footer?: ReactNode;
}

/**
 * A provider's page: its header, with the verified badge for a verified
 * provider, its address, contact and services, the text about it, then the
 * footer.
 */
export function ProviderViewBody({ content, footer }: ProviderViewBodyProps) {
  const { t } = useTranslation();

  return (
    <div id="page-document" className="view-wrapper provider-view">
      <div className="mainWrapper">
        <OrganizationHeader
          content={content}
          label={t('casestudy.provider')}
          isVerified={isVerifiedProvider(content)}
        />
        <ProviderInfo content={content} className="organizationInfoBlock" />
        {content.text?.data && (
          <section className="providerAboutSection">
            <h2 className="providerAbout">{t('casestudy.about')}</h2>
            <div
              className="text"
              dangerouslySetInnerHTML={{ __html: content.text.data }}
            />
          </section>
        )}
      </div>
      {footer}
    </div>
  );
}

/**
 * The `providerView` layout: the backend reports it for a provider whose
 * listing is public, `listed` or `verified`.
 */
export default function ProviderView() {
  const content = usePageContent<Organization>();
  const location = useLocation();
  const Container = config.getComponent('Container').component!;
  if (!content) return null;

  return (
    <Container width="default">
      <ProviderViewBody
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
