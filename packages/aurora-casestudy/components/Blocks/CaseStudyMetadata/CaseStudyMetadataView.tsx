import type { CaseStudy } from '@plone-collective/casestudy';
import {
  getCaseStudySettings,
  useMetadataContent,
} from '../../../helpers/content';
import CaseStudyMetadataBody from './CaseStudyMetadataBody';
import type { CaseStudyMetadataData } from './types';

/**
 * The `case_study_metadata` block: the metadata of the case study the page
 * shows, or of the one picked as its source. Nothing on another page.
 */
export default function CaseStudyMetadataView({
  data,
}: {
  data: CaseStudyMetadataData;
}) {
  const content = useMetadataContent<CaseStudy>(
    data?.case_study_source?.[0]?.['@id'],
  );
  if (content?.['@type'] !== 'CaseStudy') return null;

  return (
    <CaseStudyMetadataBody
      data={data}
      content={content}
      settings={getCaseStudySettings()}
    />
  );
}
