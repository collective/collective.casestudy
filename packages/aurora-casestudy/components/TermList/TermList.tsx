import type { VocabularyTerm } from '@plone-collective/casestudy';
import { cx } from '../../helpers/cx';

export interface TermListProps {
  terms: VocabularyTerm[];
  className?: string;
}

/**
 * Vocabulary terms on one line, separated by commas. Inline, so it can sit
 * in a paragraph.
 */
export default function TermList({ terms, className }: TermListProps) {
  return (
    <span className={cx('term-list', className)}>
      {terms.map((term, index) => (
        <span key={term.token || index} className={`term ${term.token}`}>
          {term.title || term.token}
          {index < terms.length - 1 ? ', ' : ''}
        </span>
      ))}
    </span>
  );
}
