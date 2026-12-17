import { useEffect, useState } from 'react';
import { useRouteLoaderData } from 'react-router';
import config from '@plone/registry';
import {
  resolveCaseStudySettings,
  type CaseStudySettings,
} from '@plone-collective/casestudy';
import { fetchContent } from './backend';

/** The content of the page, from Aurora's root loader. */
export function usePageContent<T>(): T | null {
  const root = useRouteLoaderData('root') as { content?: T } | undefined;
  return root?.content ?? null;
}

/**
 * The content a metadata block shows: the page's, or, when the block picked
 * a source, that item, loaded in the browser.
 *
 * @param targetPath - The `@id` of the picked source, if any.
 */
export function useMetadataContent<T>(targetPath?: string): T | null {
  const page = usePageContent<T>();
  const [source, setSource] = useState<T | null>(null);

  useEffect(() => {
    setSource(null);
    if (!targetPath) return;
    let current = true;
    fetchContent<T>(targetPath).then((data) => {
      if (current) setSource(data);
    });
    return () => {
      current = false;
    };
  }, [targetPath]);

  return targetPath ? source : page;
}

type BlocksContent = {
  blocks?: Record<string, unknown> | null;
  blocks_layout?: { items?: string[] } | null;
};

/**
 * Whether the content has blocks to render. Plone saves a content item made
 * without blocks with an empty `blocks`, which `hasBlocksData` counts as
 * blocks: this only counts blocks in the layout, or nodes in the editor's
 * `main` document.
 */
export function hasBlocksToRender(content: BlocksContent): boolean {
  const main = content.blocks?.main as { value?: unknown } | undefined;
  if (main && Array.isArray(main.value)) return main.value.length > 0;
  return (content.blocks_layout?.items?.length ?? 0) > 0;
}

/** `config.settings.casestudy`, checked and completed with the defaults. */
export function getCaseStudySettings(): CaseStudySettings {
  return resolveCaseStudySettings(config.settings?.casestudy);
}
