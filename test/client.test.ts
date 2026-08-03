import { describe, expect, it, vi } from 'vitest';
import { FetchLayerAppStore, FetchLayerError } from '../src';

describe('FetchLayerAppStore', () => {
  it('sends authenticated POST requests to the correct endpoint', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      statusText: 'OK',
      headers: new Headers({ 'content-type': 'application/json' }),
      json: async () => ({ reviews: [{ rating: 5, title: 'Great app' }], pagesFetched: 1 }),
    });

    const client = new FetchLayerAppStore({
      apiKey: 'ss_test_123',
      fetch: fetchMock as unknown as typeof fetch,
    });

    const response = await client.getReviews({
      appId: '1234567890',
      country: 'us',
      pages: 1,
    });

    expect(response).toEqual({ reviews: [{ rating: 5, title: 'Great app' }], pagesFetched: 1 });
    expect(fetchMock).toHaveBeenCalledWith(
      'https://api.fetchlayer.dev/appstore/reviews',
      expect.objectContaining({
        method: 'POST',
        headers: expect.objectContaining({
          Authorization: 'Bearer ss_test_123',
          'Content-Type': 'application/json',
          'User-Agent': '@fetchlayer/appstore',
        }),
        body: JSON.stringify({ appId: '1234567890', country: 'us', pages: 1 }),
      }),
    );
  });

  it('throws a FetchLayerError with parsed API details', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: false,
      status: 401,
      statusText: 'Unauthorized',
      headers: new Headers({ 'content-type': 'application/json' }),
      json: async () => ({ error: 'Invalid API key' }),
    });

    const client = new FetchLayerAppStore({
      apiKey: 'bad-key',
      fetch: fetchMock as unknown as typeof fetch,
    });

    await expect(client.searchApps({ query: 'notion' })).rejects.toEqual(
      expect.objectContaining<Partial<FetchLayerError>>({
        name: 'FetchLayerError',
        message: 'Invalid API key',
        status: 401,
      }),
    );
  });

  it('supports all public endpoint helpers', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      statusText: 'OK',
      headers: new Headers({ 'content-type': 'application/json' }),
      json: async () => ({ ok: true }),
    });

    const client = new FetchLayerAppStore({
      apiKey: 'ss_test_123',
      fetch: fetchMock as unknown as typeof fetch,
    });

    await client.searchApps({ query: 'notion', country: 'us', platform: 'iphone' });
    await client.getReviews({ appId: '1234567890', country: 'us', platforms: ['iphone', 'ipad'], sort: 'recent', pages: 2 });

    expect(fetchMock).toHaveBeenCalledTimes(2);
  });
});
