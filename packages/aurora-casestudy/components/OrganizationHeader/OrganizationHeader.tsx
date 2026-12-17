import type { Organization } from '@plone-collective/casestudy';
import OrganizationLogo from '../OrganizationLogo/OrganizationLogo';
import OrganizationSocialLinks from '../OrganizationSocialLinks/OrganizationSocialLinks';
import VerifiedBadge from '../VerifiedBadge/VerifiedBadge';

export interface OrganizationHeaderProps {
  /** The organization, as the backend serializes it. */
  content: Organization;
  /** A label above the title, such as "Provider". */
  label?: string;
  isVerified?: boolean;
}

/**
 * The top of an organization's page: its logo, the label, its title with
 * the verified badge, its description and its social networks.
 */
export default function OrganizationHeader({
  content,
  label = '',
  isVerified = false,
}: OrganizationHeaderProps) {
  return (
    <div className="organizationHeader">
      <OrganizationLogo content={content} align="center" size="large" />
      <div className="organizationSummary">
        {label && <span className="organizationLabel">{label}</span>}
        <h1 className="organizationTitle documentFirstHeading">
          {content.title}
          {isVerified && (
            <>
              {' '}
              <VerifiedBadge className="verifiedBadge" />
            </>
          )}
        </h1>
        {content.description && (
          <p className="organizationDescription documentDescription">
            {content.description}
          </p>
        )}
        <OrganizationSocialLinks content={content} align="left" size="medium" />
      </div>
    </div>
  );
}
