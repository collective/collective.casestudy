import { Fragment, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import {
  LAYOUT_IMAGE_SCALE,
  resolveLayout,
  type CaseStudy,
  type CaseStudySettings,
  type MetadataSection,
} from '@plone-collective/casestudy';
import { cx } from '../../../helpers/cx';
import CountryInfo from '../../InfoBlocks/CountryInfo';
import IndustryInfo from '../../InfoBlocks/IndustryInfo';
import SinceInfo from '../../InfoBlocks/SinceInfo';
import InfoBox from '../../InfoBox/InfoBox';
import OrganizationList from '../../OrganizationList/OrganizationList';
import PreviewImage from '../../PreviewImage/PreviewImage';
import TermList from '../../TermList/TermList';
import type { CaseStudyMetadataData } from './types';

/** The class every section of the block has. */
const BOX = 'metadata-box';

export interface CaseStudyMetadataBodyProps {
  data: CaseStudyMetadataData;
  /** The case study the block shows. */
  content: CaseStudy;
  settings: CaseStudySettings;
}

/**
 * The metadata of a case study: its screenshot, then one box for each
 * section of the settings' order that has a value.
 */
export default function CaseStudyMetadataBody({
  data,
  content,
  settings,
}: CaseStudyMetadataBodyProps) {
  const { t } = useTranslation();
  const layout = resolveLayout(data?.layout);
  const { order, startFormat, organizationsDisplay, providersDisplay } =
    settings.metadata;

  const sections: Record<MetadataSection, () => ReactNode> = {
    organizations: () =>
      Boolean(content.organizations?.length) && (
        <InfoBox
          name="organizations"
          title={t('casestudy.organizations')}
          as="div"
          className={BOX}
        >
          <OrganizationList
            items={content.organizations ?? []}
            showLogo={organizationsDisplay === 'logo'}
          />
        </InfoBox>
      ),
    providers: () =>
      Boolean(content.providers?.length) && (
        <InfoBox
          name="providers"
          title={t('casestudy.providers')}
          as="div"
          className={BOX}
        >
          <OrganizationList
            items={content.providers ?? []}
            showLogo={providersDisplay === 'logo'}
          />
        </InfoBox>
      ),
    industry: () => <IndustryInfo content={content} className={BOX} />,
    country: () => <CountryInfo content={content} className={BOX} />,
    start: () => (
      <SinceInfo content={content} format={startFormat} className={BOX} />
    ),
    usages: () =>
      Boolean(content.usages?.length) && (
        <InfoBox name="usages" title={t('casestudy.usage')} className={BOX}>
          <TermList terms={content.usages ?? []} />
        </InfoBox>
      ),
    versions: () =>
      Boolean(content.versions?.length) && (
        <InfoBox
          name="versions"
          title={t('casestudy.versions')}
          className={BOX}
        >
          <TermList terms={content.versions ?? []} />
        </InfoBox>
      ),
    website: () =>
      content.remoteUrl && (
        <InfoBox name="website" title={t('casestudy.website')} className={BOX}>
          <a href={content.remoteUrl} target="_blank" rel="noopener noreferrer">
            {t('casestudy.visitWebsite')}
          </a>
        </InfoBox>
      ),
    subjects: () =>
      Boolean(content.subjects?.length) && (
        <InfoBox
          name="subjects"
          title={t('casestudy.what')}
          as="ul"
          className={BOX}
        >
          {content.subjects?.map((subject) => (
            <li key={subject}>{subject}</li>
          ))}
        </InfoBox>
      ),
  };

  return (
    <aside className={cx('casestudy-metadata-block', `layout-${layout}`)}>
      {content.preview_image_link && (
        <figure className="website-image">
          <PreviewImage
            link={content.preview_image_link}
            caption={content.preview_caption_link}
            scale={LAYOUT_IMAGE_SCALE[layout]}
          />
        </figure>
      )}
      <div className="metadata-boxes">
        {order.map((section) => (
          <Fragment key={section}>{sections[section]()}</Fragment>
        ))}
      </div>
    </aside>
  );
}
