import config from '@plone/registry';
import RenderBlocks from '@plone/layout/blocks/RenderBlocks';
import type { Content } from '@plone/types';
import type { CaseStudy, CaseStudySettings } from '@plone-collective/casestudy';
import DocumentTitle from '@plone/layout/components/DocumentTitle/DocumentTitle';
import {
  getCaseStudySettings,
  hasBlocksToRender,
  usePageContent,
} from '../../../helpers/content';
import CaseStudyMetadataBody from '../../Blocks/CaseStudyMetadata/CaseStudyMetadataBody';

export interface CaseStudyViewBodyProps {
  content: CaseStudy;
  settings: CaseStudySettings;
}

/**
 * A case study without blocks: its title, its description and its metadata,
 * as the metadata block shows them.
 */
export function CaseStudyViewBody({
  content,
  settings,
}: CaseStudyViewBodyProps) {
  return (
    <div className="casestudy-view">
      <DocumentTitle>{content.title}</DocumentTitle>
      {content.description && (
        <p className="documentDescription">{content.description}</p>
      )}
      <CaseStudyMetadataBody data={{}} content={content} settings={settings} />
    </div>
  );
}

/**
 * The view of a `CaseStudy`. Its blocks, with the case study metadata block,
 * or, without blocks, {@link CaseStudyViewBody}.
 */
export default function CaseStudyView() {
  const content = usePageContent<CaseStudy & Content>();
  const Container = config.getComponent('Container').component!;
  if (!content) return null;

  return (
    <Container width="default" className="casestudy-view-wrapper">
      {hasBlocksToRender(content) ? (
        <RenderBlocks content={content} />
      ) : (
        <CaseStudyViewBody
          content={content}
          settings={getCaseStudySettings()}
        />
      )}
    </Container>
  );
}
