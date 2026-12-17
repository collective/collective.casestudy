import type { APIRequestContext } from '@playwright/test';
import { createContent } from './content';

/**
 * Creates a Case Study as Volto saves it: the title, the description and the
 * Case Study Metadata block in `blocks`. Aurora migrates the blocks to its
 * editor's document when it loads the page.
 */
export async function createCaseStudy(
  request: APIRequestContext,
  { id, title, withBlocks = true }: { id: string; title: string; withBlocks?: boolean },
) {
  await createContent(request, {
    contentType: 'CaseStudy',
    contentId: id,
    contentTitle: title,
    contentDescription: 'The community site of Plone.',
    bodyModifier: (body) => ({
      ...body,
      remoteUrl: 'https://plone.org',
      industry: 'ngo',
      country: 'BR',
      start: '2023-10-01',
      ...(withBlocks
        ? {
            blocks: {
              'a7f5e8d1-0000-4000-8000-000000000001': { '@type': 'title' },
              'a7f5e8d1-0000-4000-8000-000000000002': {
                '@type': 'description',
              },
              'a7f5e8d1-0000-4000-8000-000000000003': {
                '@type': 'case_study_metadata',
              },
            },
            blocks_layout: {
              items: [
                'a7f5e8d1-0000-4000-8000-000000000001',
                'a7f5e8d1-0000-4000-8000-000000000002',
                'a7f5e8d1-0000-4000-8000-000000000003',
              ],
            },
          }
        : {}),
    }),
  });
}

/** Creates an Organization, with the fields its schema requires. */
export async function createOrganization(
  request: APIRequestContext,
  { id, title }: { id: string; title: string },
) {
  await createContent(request, {
    contentType: 'Organization',
    contentId: id,
    contentTitle: title,
    contentDescription: 'The non-profit behind Plone.',
    bodyModifier: (body) => ({
      ...body,
      industry: 'ngo',
      organization_size: 'small',
      country: 'US',
      city: 'Wilmington',
    }),
  });
}
