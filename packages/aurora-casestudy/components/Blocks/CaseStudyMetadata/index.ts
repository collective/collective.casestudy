import type { BlockConfigBase } from '@plone/types';
import CaseStudyMetadataView from './CaseStudyMetadataView';
import { CaseStudyMetadataSchema } from './schema';

/**
 * The `case_study_metadata` block. Without an edit component, Aurora's
 * editor shows the view, and the settings in the sidebar.
 */
const CaseStudyMetadataBlockInfo = {
  id: 'case_study_metadata',
  title: 'Case Study Metadata',
  category: 'text',
  view: CaseStudyMetadataView,
  blockSchema: CaseStudyMetadataSchema,
} satisfies Partial<BlockConfigBase>;

export default CaseStudyMetadataBlockInfo;
