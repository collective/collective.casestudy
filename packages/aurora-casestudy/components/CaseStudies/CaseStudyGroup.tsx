import type { CaseStudySummary } from '@plone-collective/casestudy';
import { cx } from '../../helpers/cx';
import CaseStudyEntry from './CaseStudyEntry';

export interface CaseStudyGroupProps {
  items: CaseStudySummary[];
  /** The heading of the group, translated. */
  title: string;
  className?: string;
}

/** One group of case studies under a heading: nothing when it's empty. */
export default function CaseStudyGroup({
  items,
  title,
  className,
}: CaseStudyGroupProps) {
  if (!items?.length) return null;

  return (
    <section className={cx('case-studies-group', 'case-studies', className)}>
      <h2 className="case-studies-title">{title}</h2>
      <ul className="case-studies-list">
        {items.map((item) => (
          <CaseStudyEntry key={item['@id']} item={item} />
        ))}
      </ul>
    </section>
  );
}
