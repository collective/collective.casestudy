import { useTranslation } from 'react-i18next';
import type { CaseStudyRelations } from '@plone-collective/casestudy';
import { cx } from '../../helpers/cx';
import CaseStudyGroup from './CaseStudyGroup';

export interface CaseStudiesProps {
  /** The organization's `case_studies`, as the REST API serializes them. */
  case_studies: CaseStudyRelations | null | undefined;
  /** A band across the page. */
  full?: boolean;
  className?: string;
}

/**
 * The case studies an organization takes part in, in two groups: the work
 * it delivered as a provider, and the case studies about it. An empty group
 * is left out, and both empty render nothing.
 */
export default function CaseStudies({
  case_studies,
  full = true,
  className,
}: CaseStudiesProps) {
  const { t } = useTranslation();
  const provided = case_studies?.provided ?? [];
  const received = case_studies?.received ?? [];
  if (!provided.length && !received.length) return null;
  const classes = cx('case-studies', className, full && 'full');

  return (
    <>
      {provided.length > 0 && (
        <div className={cx('provided', classes)}>
          <CaseStudyGroup items={provided} title={t('casestudy.projects')} />
        </div>
      )}
      {received.length > 0 && (
        <div className={cx('received', classes)}>
          <CaseStudyGroup items={received} title={t('casestudy.caseStudies')} />
        </div>
      )}
    </>
  );
}
