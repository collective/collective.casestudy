import {
  getPreviewImageSource,
  type PreviewImageLink,
} from '@plone-collective/casestudy';

export interface PreviewImageProps {
  link: PreviewImageLink | null | undefined;
  /** The text alternative: the `preview_caption_link` of the content. */
  caption?: string | null;
  /** The scale to prefer. */
  scale?: string;
}

/** The image a `preview_image_link` relation points to, or nothing. */
export default function PreviewImage({
  link,
  caption,
  scale,
}: PreviewImageProps) {
  const source = getPreviewImageSource(link, scale);
  if (!source) return null;

  return (
    <img
      src={source.src}
      alt={caption || ''}
      width={source.width}
      height={source.height}
      loading="lazy"
      decoding="async"
      className="preview-image"
    />
  );
}
