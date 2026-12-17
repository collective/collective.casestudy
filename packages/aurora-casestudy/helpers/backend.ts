/** The resource route that loads another content item of the site. */
export const CONTENT_ROUTE = '/@casestudy-content';

/**
 * A content item of the site, through {@link CONTENT_ROUTE}. Never throws.
 *
 * @param path - The item's path, or its absolute URL.
 * @returns The item, or `null` when it can't be loaded.
 */
export async function fetchContent<T>(path: string): Promise<T | null> {
  const relative = path.replace(/^https?:\/\/[^/]+/, '').replace(/^\/+/, '');
  if (!relative) return null;
  try {
    const response = await fetch(`${CONTENT_ROUTE}/${relative}`, {
      credentials: 'include',
      headers: { Accept: 'application/json' },
    });
    return response.ok ? ((await response.json()) as T) : null;
  } catch {
    return null;
  }
}
