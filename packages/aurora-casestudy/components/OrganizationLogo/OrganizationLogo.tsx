import { useTranslation } from 'react-i18next';
import {
  getPreviewImageSource,
  type Organization,
} from '@plone-collective/casestudy';
import { cx } from '../../helpers/cx';

export interface OrganizationLogoProps {
  /** The organization: its `preview_image_link` is its logo. */
  content: Pick<
    Organization,
    'title' | 'preview_image_link' | 'preview_caption_link'
  >;
  align?: 'left' | 'right' | 'center';
  size?: 'small' | 'medium' | 'large';
  className?: string;
}

/**
 * The organization's logo. Its text alternative is `preview_caption_link`,
 * or names the organization. Nothing without a logo.
 */
export default function OrganizationLogo({
  content,
  align = 'right',
  size = 'medium',
  className,
}: OrganizationLogoProps) {
  const { t } = useTranslation();
  const source = getPreviewImageSource(content?.preview_image_link, 'large');
  if (!source) return null;

  return (
    <div className={cx('organizationLogo', className)}>
      <figure className={`figure align-${align} size-${size}`}>
        <img
          src={source.src}
          width={source.width}
          height={source.height}
          alt={
            content.preview_caption_link ||
            t('casestudy.logo', { title: content.title })
          }
          loading="lazy"
          decoding="async"
        />
      </figure>
    </div>
  );
}
