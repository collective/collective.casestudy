import type { APIRequestContext } from '@playwright/test';
import { createContent } from './content';

/**
 * Creates a Case Study with the blocks its add form starts with: the title,
 * the description, and the Case Study Metadata block.
 */
export async function createCaseStudy(
  request: APIRequestContext,
  { id, title }: { id: string; title: string },
) {
  await createContent(request, {
    contentType: 'CaseStudy',
    contentId: id,
    contentTitle: title,
    bodyModifier: (body) => ({
      ...body,
      remoteUrl: 'https://plone.org',
      industry: 'ngo',
      country: 'BR',
      blocks: {
        'a7f5e8d1-0000-4000-8000-000000000001': { '@type': 'title' },
        'a7f5e8d1-0000-4000-8000-000000000002': { '@type': 'description' },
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
    }),
  });
}
