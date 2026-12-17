import type { ConfigType } from '@plone/registry';
import type { BlockConfigBase } from '@plone/types';
import CaseStudyMetadataBlockInfo from '../components/Blocks/CaseStudyMetadata';
import OrganizationMetadataBlockInfo from '../components/Blocks/OrganizationMetadata';

/**
 * The document a new `CaseStudy` starts with in the editor: the title, the
 * case study metadata block and an empty paragraph, as in the Volto add-on.
 * Plone Aurora has no description block: the description stays a field of
 * the form.
 */
export const getCaseStudyDocument = () => [
  { type: 'title', children: [{ text: '' }] },
  {
    type: 'ploneBlock',
    '@type': 'case_study_metadata',
    children: [{ text: '' }],
  },
  { type: 'p', children: [{ text: '' }] },
];

export default function install(config: ConfigType) {
  // Registered blocks also migrate: a page made in Volto, with these blocks
  // in `blocks`, shows them in Aurora.
  config.blocks.blocksConfig.case_study_metadata =
    CaseStudyMetadataBlockInfo as unknown as BlockConfigBase;
  config.blocks.blocksConfig.organization_metadata =
    OrganizationMetadataBlockInfo as unknown as BlockConfigBase;

  config.blocks.initialBlocks = {
    ...config.blocks.initialBlocks,
    CaseStudy: getCaseStudyDocument(),
  };

  return config;
}
