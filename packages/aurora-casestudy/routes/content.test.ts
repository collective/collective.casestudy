import { describe, expect, it, vi } from 'vitest';
import {
  RouterContextProvider,
  type LoaderFunctionArgs,
  type RouterContext,
} from 'react-router';
import config from '@plone/registry';
import { ploneClientContext } from '@plone/aurora/app/middleware.server';
import { loader } from './content';

type PloneClient =
  typeof ploneClientContext extends RouterContext<infer T> ? T : never;

vi.mock('@plone/aurora/app/middleware.server', async () => {
  const { createContext } = await import('react-router');
  return { ploneClientContext: createContext() };
});

function call(path: string, getContent: ReturnType<typeof vi.fn>) {
  const context = new RouterContextProvider();
  context.set(ploneClientContext, { getContent } as unknown as PloneClient);
  return loader({
    params: { '*': path },
    request: new Request(`http://localhost/@casestudy-content/${path}`),
    context,
  } as unknown as LoaderFunctionArgs<RouterContextProvider>);
}

describe('/@casestudy-content', () => {
  it('refuses an empty path', async () => {
    const response = await call('', vi.fn());
    expect(response.status).toBe(400);
  });

  it('returns the content, with the site URLs made relative', async () => {
    config.settings.apiPath = 'http://localhost:8080/Plone';
    const getContent = vi.fn().mockResolvedValue({
      data: {
        '@id': 'http://localhost:8080/Plone/cases/one',
        '@type': 'CaseStudy',
        title: 'One',
      },
    });
    const response = await call('cases/one', getContent);
    expect(getContent).toHaveBeenCalledWith({ path: '/cases/one' });
    expect(response.status).toBe(200);
    const body = await response.json();
    expect(body['@type']).toBe('CaseStudy');
    expect(body['@id']).toBe('/cases/one');
  });

  it('answers with the backend status when it fails', async () => {
    const getContent = vi.fn().mockRejectedValue({ status: 404 });
    const response = await call('cases/missing', getContent);
    expect(response.status).toBe(404);
  });
});
