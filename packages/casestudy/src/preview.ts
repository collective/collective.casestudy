import type { ContentSummary, PreviewImageLink } from './types';

/** The scale the metadata blocks ask for by default. */
export const PREVIEW_SCALE = 'preview';

/**
 * The field `plone.volto` indexes for content whose image is a relation, not
 * an image field of its own: every content type of collective.casestudy.
 */
export const SUMMARY_IMAGE_FIELD = 'preview_image_link';

export interface ImageSource {
  src: string;
  width?: number;
  height?: number;
}

const stripSlash = (url: string) => url.replace(/\/+$/, '');

/**
 * The image a `preview_image_link` relation points to.
 *
 * plone.restapi emits `image_scales` as `{ <field>: [ … ] }`, and each
 * `download` in it is relative to the *linked image's* `@id`. Without the
 * scale asked for, the original image.
 *
 * @param link - The `preview_image_link` value.
 * @param scaleName - The scale to prefer.
 * @returns The source, or `undefined` when there is no usable image.
 */
export function getPreviewImageSource(
  link: PreviewImageLink | null | undefined,
  scaleName: string = PREVIEW_SCALE,
): ImageSource | undefined {
  const image = link?.image_scales?.image?.[0];
  if (!image || !link) return undefined;
  const scale = image.scales?.[scaleName];
  const download = scale?.download ?? image.download;
  if (!download) return undefined;
  return {
    src: `${stripSlash(link['@id'])}/${download}`,
    width: scale?.width ?? image.width,
    height: scale?.height ?? image.height,
  };
}

/**
 * The name of the `image_scales` entry that holds a summary's image. A
 * summary without `image_field` uses `preview_image_link`.
 */
export function getSummaryImageField(item: ContentSummary): string {
  return item.image_field || SUMMARY_IMAGE_FIELD;
}

/**
 * Whether a summary has an image to show: a summary without one has an empty
 * `image_field`, and a broken relation leaves `image_scales` null.
 */
export function hasSummaryImage(item: ContentSummary): boolean {
  return Boolean(item.image_scales?.[getSummaryImageField(item)]?.length);
}

/**
 * The image of a summary, such as a related organization's logo.
 *
 * A `preview_image_link` image carries a `base_path`, the path of the linked
 * image, which its `download` paths are relative to: without it, they are
 * relative to the summary's own `@id`. An absolute `download` is kept.
 *
 * @param item - The summary.
 * @param scaleName - The scale to prefer.
 */
export function getSummaryImageSource(
  item: ContentSummary,
  scaleName: string = PREVIEW_SCALE,
): ImageSource | undefined {
  const image = item.image_scales?.[getSummaryImageField(item)]?.[0];
  if (!image) return undefined;
  const scale = image.scales?.[scaleName];
  const download = scale?.download ?? image.download;
  if (!download) return undefined;
  const absolute = /^(https?:)?\//.test(download);
  const base = stripSlash(image.base_path ?? item['@id']);
  return {
    src: absolute ? download : `${base}/${download}`,
    width: scale?.width ?? image.width,
    height: scale?.height ?? image.height,
  };
}
