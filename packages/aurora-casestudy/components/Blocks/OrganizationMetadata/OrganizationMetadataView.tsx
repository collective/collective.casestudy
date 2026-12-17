import type { Organization } from '@plone-collective/casestudy';
import { useMetadataContent } from '../../../helpers/content';
import type { OrganizationMetadataData } from '../CaseStudyMetadata/types';
import OrganizationMetadataBody from './OrganizationMetadataBody';

/**
 * The `organization_metadata` block: the metadata of the organization the
 * page shows, or of the one picked as its source. Nothing on another page.
 */
export default function OrganizationMetadataView({
  data,
}: {
  data: OrganizationMetadataData;
}) {
  const content = useMetadataContent<Organization>(
    data?.organization_source?.[0]?.['@id'],
  );
  if (content?.['@type'] !== 'Organization') return null;

  return <OrganizationMetadataBody content={content} />;
}
