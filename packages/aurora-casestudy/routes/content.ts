import { RouterContextProvider, type LoaderFunctionArgs } from 'react-router';
import { ploneClientContext } from '@plone/aurora/app/middleware.server';
import { flattenToAppURL } from '@plone/helpers';

/**
 * `GET /@casestudy-content/<path>`: a content item of the site, with the
 * credentials of the user. The metadata blocks read the case study or the
 * organization picked as their source through it.
 */
export async function loader({
  params,
  context,
}: LoaderFunctionArgs<RouterContextProvider>) {
  const path = (params['*'] || '').replace(/^\/+/, '');
  if (!path) {
    return Response.json({ error: 'Missing content path' }, { status: 400 });
  }

  const cli = context.get(ploneClientContext);
  try {
    const { data } = await cli.getContent({ path: `/${path}` });
    return Response.json(flattenToAppURL(data));
  } catch (error) {
    const status =
      (error as { status?: number })?.status ??
      (error as { response?: { status?: number } })?.response?.status ??
      502;
    return Response.json(
      { error: 'Failed to load the content' },
      { status: status >= 400 && status < 600 ? status : 502 },
    );
  }
}
