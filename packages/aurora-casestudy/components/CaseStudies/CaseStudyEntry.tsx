import { Link } from 'react-router';
import {
  getSummaryImageSource,
  hasSummaryImage,
  type CaseStudySummary,
} from '@plone-collective/casestudy';

export interface CaseStudyEntryProps {
  /** One case study, as the REST API summarizes it. */
  item: CaseStudySummary;
}

/**
 * One case study: its screenshot, title and description, in one link to it.
 * A list item: `CaseStudyGroup` puts it in a list.
 */
export default function CaseStudyEntry({ item }: CaseStudyEntryProps) {
  if (!item?.['@id']) return null;
  const image = hasSummaryImage(item)
    ? getSummaryImageSource(item, 'preview')
    : undefined;

  return (
    <li className="case-study">
      <Link to={item['@id']} className="case-study-link">
        {image && (
          <span className="case-study-image">
            {/* The title names the link: the image is decorative. */}
            <img
              src={image.src}
              width={image.width}
              height={image.height}
              alt=""
              loading="lazy"
              decoding="async"
            />
          </span>
        )}
        <span className="case-study-body">
          <span className="case-study-title">{item.title}</span>
          {item.description && (
            <span className="case-study-description">{item.description}</span>
          )}
        </span>
      </Link>
    </li>
  );
}
