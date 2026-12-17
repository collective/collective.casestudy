/**
 * The content of collective.casestudy, as plone.restapi serializes it.
 *
 * These types stand on their own: they don't extend `@plone/types`, so both
 * the Volto add-on and the Aurora add-on can use them, whatever version of
 * `@plone/types` their app has.
 */

/** A term of a `zope.schema.Choice` or `List`, as plone.restapi serializes it. */
export interface VocabularyTerm {
  token: string;
  title?: string | null;
}

/**
 * One entry of the `social_links` field, from the
 * `plonegovbr.socialmedia.links` behavior. `id` names the network: `website`,
 * `mastodon`, `github`, and so on.
 */
export interface SocialMediaItem {
  '@id': string;
  id: string;
  title: string;
  href: { '@id': string; title?: string }[];
}

/** One scale of an image. */
export interface ImageScale {
  download: string;
  width?: number;
  height?: number;
}

/** An image field's value inside `image_scales`. */
export interface ImageInfo extends ImageScale {
  'content-type'?: string;
  filename?: string;
  size?: number;
  /** Set when the image belongs to another item, as for `preview_image_link`. */
  base_path?: string;
  scales?: Record<string, ImageScale>;
}

/** `image_scales` of a summary: each field holds a *list* of images. */
export type ImageScales = Record<string, ImageInfo[]>;

/** A catalog summary, as in a relation value or a listing entry. */
export interface ContentSummary {
  '@id': string;
  '@type'?: string;
  title: string;
  description?: string;
  review_state?: string;
  image_field?: string | null;
  image_scales?: ImageScales | null;
}

/**
 * The `preview_image_link` relation, from the `volto.preview_image_link`
 * behavior. The `download` paths inside `image_scales` are relative to this
 * item's `@id`.
 */
export type PreviewImageLink = ContentSummary;

/** An `Organization` in the `organizations` or `providers` of a case study. */
export type OrganizationSummary = ContentSummary;

/** A `CaseStudy` in the `case_studies` of an organization. */
export type CaseStudySummary = ContentSummary;

/**
 * The case studies an organization takes part in: `provided` are the ones it
 * delivered as a solution provider, `received` the ones it is the subject of.
 */
export interface CaseStudyRelations {
  provided?: CaseStudySummary[];
  received?: CaseStudySummary[];
}

/** A `CaseStudy`. */
export interface CaseStudy {
  '@id': string;
  '@type': 'CaseStudy' | string;
  id?: string;
  title: string;
  description?: string;
  remoteUrl?: string | null;
  preview_image_link?: PreviewImageLink | null;
  preview_caption_link?: string | null;
  industry?: VocabularyTerm | null;
  country?: VocabularyTerm | null;
  /** A `schema.Date`, serialized as `YYYY-MM-DD`. */
  start?: string | null;
  usages?: VocabularyTerm[];
  versions?: VocabularyTerm[];
  organizations?: OrganizationSummary[];
  providers?: OrganizationSummary[];
  subjects?: string[];
}

/** An `Organization`, with the behaviors collective.casestudy gives it. */
export interface Organization {
  '@id': string;
  '@type': 'Organization' | string;
  id?: string;
  title: string;
  description?: string;
  preview_image_link?: PreviewImageLink | null;
  preview_caption_link?: string | null;
  industry?: VocabularyTerm | null;
  organization_size?: VocabularyTerm | null;
  social_links?: SocialMediaItem[];
  contact_name?: string | null;
  contact_email?: string | null;
  contact_phone?: string | null;
  address?: string | null;
  address_2?: string | null;
  city?: string | null;
  state?: string | null;
  postal_code?: string | null;
  country?: VocabularyTerm | null;
  is_provider?: boolean;
  services?: VocabularyTerm[];
  subjects?: string[];
  case_studies?: CaseStudyRelations;
  /** The `text` of `collective.casestudy.provider_info`: rich text. */
  text?: { data: string; 'content-type'?: string; encoding?: string } | null;
  /**
   * The state in every workflow of the chain, as `<workflow-id>|<state-id>`,
   * primary workflow first.
   */
  workflow_states?: string[];
  /** The view the backend chose: `providerView` for a listed provider. */
  layout?: string;
}
