import type {
  CaseStudy,
  CaseStudySummary,
  Organization,
  OrganizationSummary,
  PreviewImageLink,
  SocialMediaItem,
} from '@plone-collective/casestudy';

// The content of the stories and the tests. The images are those of the
// Volto app's Storybook, which the Aurora app's Storybook serves at
// `fixtures/`: relative, so they load wherever the Storybook is published.

const IMAGES = 'fixtures';

/** An image item, as a `preview_image_link` relation serializes it. */
function imageLink(
  file: string,
  title: string,
  width: number,
  height: number,
): PreviewImageLink {
  return {
    '@id': IMAGES,
    '@type': 'Image',
    title,
    image_field: 'image',
    image_scales: {
      image: [
        { download: file, filename: file, width, height, 'content-type': 'image/png', scales: {} },
      ],
    },
  };
}

export const LOGO = imageLink('logo-plone-foundation.png', 'Plone Foundation logo', 600, 131);
export const SCREENSHOT = imageLink('screenshot-plone-org.png', 'plone.org', 1200, 675);
export const SCREENSHOT_DIRACOM = imageLink('screenshot-diracom.png', 'Diracom', 1200, 604);

/** An organization in a relation field: its logo is its preview image. */
export function organizationSummary(
  id: string,
  title: string,
  withLogo = true,
): OrganizationSummary {
  return {
    '@id': `/organizations/${id}`,
    '@type': 'Organization',
    title,
    description: '',
    image_field: withLogo ? 'preview_image_link' : '',
    image_scales: withLogo
      ? {
          preview_image_link: [
            {
              download: 'logo-plone-foundation.png',
              base_path: IMAGES,
              width: 600,
              height: 131,
              scales: {},
            },
          ],
        }
      : null,
  };
}

export const PLONE_FOUNDATION = organizationSummary('plone-foundation', 'Plone Foundation');
export const KITCONCEPT = organizationSummary('kitconcept', 'kitconcept', false);
export const SIMPLES = organizationSummary('simples', 'Simples Consultoria', false);

/** A case study, as an organization's `case_studies` lists it. */
export function caseStudySummary(
  id: string,
  title: string,
  description: string,
  screenshot?: string,
): CaseStudySummary {
  return {
    '@id': `/case-studies/${id}`,
    '@type': 'CaseStudy',
    title,
    description,
    review_state: 'published',
    image_field: screenshot ? 'preview_image_link' : '',
    image_scales: screenshot
      ? {
          preview_image_link: [
            { download: screenshot, base_path: IMAGES, width: 1200, height: 675, scales: {} },
          ],
        }
      : null,
  };
}

export const CASE_STUDY_SUMMARIES = {
  provided: [
    caseStudySummary(
      'plone-org',
      'New plone.org',
      'A rebuild of the community site on Plone 6, with a Volto frontend.',
      'screenshot-plone-org.png',
    ),
    caseStudySummary(
      'diracom',
      'Diracom',
      'A corporate site with a catalog of products.',
      'screenshot-diracom.png',
    ),
  ],
  received: [
    caseStudySummary(
      'news-site',
      'News site',
      'A newsroom with heavy traffic, running Plone behind a CDN.',
    ),
  ],
};

export const SOCIAL_LINKS: SocialMediaItem[] = [
  {
    '@id': 'link-website',
    id: 'website',
    title: 'Web site',
    href: [{ '@id': 'https://plone.org', title: 'plone.org' }],
  },
  {
    '@id': 'link-mastodon',
    id: 'mastodon',
    title: 'Mastodon',
    href: [{ '@id': 'https://fosstodon.org/@plone', title: 'Mastodon' }],
  },
  {
    '@id': 'link-github',
    id: 'github',
    title: 'GitHub',
    href: [{ '@id': 'https://github.com/plone', title: 'GitHub' }],
  },
];

export const CASE_STUDY: CaseStudy = {
  '@id': '/case-studies/plone-org',
  '@type': 'CaseStudy',
  id: 'plone-org',
  title: 'New plone.org',
  description:
    'The community site of Plone, rebuilt on Plone 6 with a Volto frontend.',
  remoteUrl: 'https://plone.org',
  preview_image_link: SCREENSHOT,
  preview_caption_link: 'The home page of plone.org',
  industry: { token: 'ngo', title: 'Non-profit' },
  country: { token: 'US', title: 'United States' },
  start: '2023-10-01',
  usages: [
    { token: 'intranet', title: 'Intranet' },
    { token: 'website', title: 'Website' },
  ],
  versions: [{ token: '6.0', title: 'Plone 6.0' }],
  organizations: [PLONE_FOUNDATION],
  providers: [KITCONCEPT, SIMPLES],
  subjects: ['community', 'open source'],
};

export const ORGANIZATION: Organization = {
  '@id': '/organizations/plone-foundation',
  '@type': 'Organization',
  id: 'plone-foundation',
  title: 'Plone Foundation',
  description:
    'The non-profit that protects and promotes Plone and its community.',
  preview_image_link: LOGO,
  preview_caption_link: null,
  industry: { token: 'ngo', title: 'Non-profit' },
  organization_size: { token: 'small', title: 'Small (1-49)' },
  social_links: SOCIAL_LINKS,
  contact_name: 'Jane Doe',
  contact_email: 'board@plone.org',
  contact_phone: '+1 555 0100',
  address: '1 Plone Street',
  address_2: 'Suite 6',
  city: 'Wilmington',
  state: 'DE',
  postal_code: '19801',
  country: { token: 'US', title: 'United States' },
  is_provider: false,
  services: [],
  subjects: ['community'],
  case_studies: { provided: [], received: CASE_STUDY_SUMMARIES.received },
  workflow_states: ['simple_publication_workflow|published'],
  layout: 'view',
};

export const PROVIDER: Organization = {
  ...ORGANIZATION,
  '@id': '/organizations/kitconcept',
  id: 'kitconcept',
  title: 'kitconcept',
  description: 'A Plone solution provider from Bonn.',
  industry: { token: 'it', title: 'Information technology' },
  is_provider: true,
  services: [
    { token: 'development', title: 'Development' },
    { token: 'hosting', title: 'Hosting' },
    { token: 'training', title: 'Training' },
  ],
  text: {
    data: '<p>We build sites, intranets and applications with Plone.</p>',
    'content-type': 'text/html',
    encoding: 'utf-8',
  },
  case_studies: CASE_STUDY_SUMMARIES,
  workflow_states: [
    'simple_publication_workflow|published',
    'provider_workflow|verified',
  ],
  layout: 'providerView',
};
