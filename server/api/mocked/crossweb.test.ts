import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { EventsSchema } from '~~/src/types/event';

type Handler = (event: { query: Record<string, string> }) => unknown;

/** Imports the handler with stubs for the Nitro auto-imports it uses. */
const loadHandler = async () => {
  vi.stubGlobal('defineEventHandler', (handler: Handler) => handler);
  vi.stubGlobal(
    'getQuery',
    (event: { query: Record<string, string> }) => event.query,
  );
  vi.stubGlobal('createError', (error: { statusCode: number }) =>
    Object.assign(new Error('HTTP error'), error),
  );
  return (await import('./crossweb.get')).default as unknown as Handler;
};

beforeEach(() => {
  vi.resetModules();
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe('GET /api/mocked/crossweb', () => {
  it.each([
    ['upcoming', {}],
    ['past', { old: '1' }],
  ])('returns valid %s mock events in development', async (_kind, query) => {
    vi.stubEnv('NODE_ENV', 'development');
    const handler = await loadHandler();

    const events = EventsSchema.parse(handler({ query }));
    expect(Object.keys(events ?? {}).length).toBeGreaterThan(0);
  });

  it('returns 404 in production', async () => {
    vi.stubEnv('NODE_ENV', 'production');
    const handler = await loadHandler();

    expect(() => handler({ query: {} })).toThrow(
      expect.objectContaining({ statusCode: 404 }),
    );
  });
});
