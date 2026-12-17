import { afterEach, describe, expect, it, vi } from 'vitest';
import { fetchContent } from './backend';

afterEach(() => vi.restoreAllMocks());

describe('fetchContent', () => {
  it('loads an item by its URL through the route', async () => {
    const fetchSpy = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValue(Response.json({ title: 'One' }));
    expect(await fetchContent('https://example.com/cases/one')).toEqual({
      title: 'One',
    });
    expect(fetchSpy.mock.calls[0][0]).toBe('/@casestudy-content/cases/one');
  });

  it('returns null on an error, or without a path', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response('', { status: 404 }),
    );
    expect(await fetchContent('/cases/missing')).toBeNull();
    expect(await fetchContent('/')).toBeNull();
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new TypeError('offline'));
    expect(await fetchContent('/cases/one')).toBeNull();
  });
});
