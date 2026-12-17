/**
 * The layouts of the case study metadata block: `full` spans the column,
 * the image first and the boxes below it; `compact` is a narrow aside beside
 * the text.
 */
export type CaseStudyMetadataLayout = 'full' | 'compact';

export const DEFAULT_LAYOUT: CaseStudyMetadataLayout = 'full';

/** The image scale each layout asks for. */
export const LAYOUT_IMAGE_SCALE: Record<CaseStudyMetadataLayout, string> = {
  full: 'great',
  compact: 'preview',
};

/**
 * The stored layout, or {@link DEFAULT_LAYOUT} for a block saved before the
 * option existed, or with an unknown value.
 *
 * @param value - The block's `layout` field.
 */
export function resolveLayout(value: unknown): CaseStudyMetadataLayout {
  return value === 'full' || value === 'compact' ? value : DEFAULT_LAYOUT;
}
