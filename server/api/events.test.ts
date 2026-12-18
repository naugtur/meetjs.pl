import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ADDITIONAL_EVENTS } from '~~/src/content/additionalEvents';
import type { EventType } from '~~/src/types/event';

interface EventsResponse {
  updatedAt: string;
  count: number;
  events: EventType[];
}

type Handler = (event: {
  query: Record<string, string>;
  headers: Record<string, string>;
}) => Promise<EventsResponse>;

const makeEvent = (
  id: number,
  date: string,
  overrides: Partial<EventType> = {},
): EventType => ({
  id,
  date_add: 0,
  date,
  time: '18:00',
  name: `Event ${id}`,
  type: 'Meetup',
  url: 'https://example.com',
  rsvp: 'https://example.com',
  city: 'Wrocław',
  address: null,
  image: '',
  serie: 'test',
  topic: ['JavaScript'],
  ...overrides,
});

const loadHandler = async (crossweb: {
  upcoming: EventType[] | null;
  past: EventType[];
}) => {
  vi.stubGlobal('defineEventHandler', (handler: Handler) => handler);
  vi.stubGlobal('getQuery', (event: { query: Record<string, string> }) => ({
    ...event.query,
  }));
  vi.stubGlobal(
    'setResponseHeaders',
    (
      event: { headers: Record<string, string> },
      headers: Record<string, string>,
    ) => {
      Object.assign(event.headers, headers);
    },
  );
  vi.doMock('../utils/crossweb', () => ({
    getEvents: vi.fn((kind: 'upcoming' | 'past') =>
      Promise.resolve(crossweb[kind]),
    ),
  }));
  return (await import('./events.get')).default as unknown as Handler;
};

describe('GET /api/events', () => {
  beforeEach(() => {
    vi.resetModules();
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date('2026-05-10T12:00:00+02:00'));
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('returns { updatedAt, count, events } with public cache and CORS headers', async () => {
    const handler = await loadHandler({
      upcoming: [
        makeEvent(1, '20.06.2026'),
        makeEvent(2, '09.05.2026'), // yesterday
        makeEvent(3, '10.05.2026'), // today
        makeEvent(4, '20.12.2026'), // > 6 months ahead
      ],
      past: [],
    });
    const { PUBLIC_API_HEADERS } = await import('../utils/eventsApi');
    const ctx = {
      query: { when: 'upcoming', additional: '0' },
      headers: {} as Record<string, string>,
    };

    const body = await handler(ctx);

    expect(ctx.headers).toEqual(PUBLIC_API_HEADERS);
    expect(typeof body.updatedAt).toBe('string');
    expect(body.count).toBe(2);
    expect(body.events.map(({ id }) => id)).toEqual([3, 1]);
  });

  it('merges and deduplicates ADDITIONAL_EVENTS unless additional=0', async () => {
    const first = ADDITIONAL_EVENTS.map((item) => {
      const [day, month, year] = item.date.split('.').map(Number);
      return new Date(year!, month! - 1, day!);
    }).sort((a, b) => a.getTime() - b.getTime())[0]!;
    vi.setSystemTime(new Date(first.getTime() - 24 * 60 * 60 * 1000));

    const duplicate = ADDITIONAL_EVENTS.find((e) => {
      const [day, month, year] = e.date.split('.').map(Number);
      const d = new Date(year!, month! - 1, day!);
      return d.getTime() === first.getTime();
    })!;

    const handler = await loadHandler({ upcoming: [duplicate], past: [] });

    const withAdditional = await handler({
      query: { when: 'upcoming' },
      headers: {},
    });
    const crosswebOnly = await handler({
      query: { when: 'upcoming', additional: '0' },
      headers: {},
    });

    expect(crosswebOnly.count).toBe(1);
    expect(
      withAdditional.events.filter(({ id }) => id === duplicate.id),
    ).toHaveLength(1);
    expect(withAdditional.count).toBe(withAdditional.events.length);
  });

  it('filters by ?city= diacritic-insensitively, ?city=summit, and ?type=', async () => {
    const handler = await loadHandler({
      upcoming: [
        makeEvent(1, '20.06.2026', {
          city: 'Wrocław',
          type: 'Spotkanie',
          name: 'meet.js Wrocław',
        }),
        makeEvent(2, '25.06.2026', {
          city: 'Warszawa',
          type: 'Conference',
          name: 'JS Summit',
        }),
      ],
      past: [],
    });

    const cityRes = await handler({
      query: { additional: '0', city: 'wroclaw' },
      headers: {},
    });
    expect(cityRes.count).toBe(1);
    expect(cityRes.events[0]?.city).toBe('Wrocław');

    const summitRes = await handler({
      query: { additional: '0', city: 'summit' },
      headers: {},
    });
    expect(summitRes.count).toBe(1);
    expect(summitRes.events[0]?.name).toBe('JS Summit');

    const typeRes = await handler({
      query: { additional: '0', type: 'spotkanie' },
      headers: {},
    });
    expect(typeRes.count).toBe(1);
    expect(typeRes.events[0]?.name).toBe('meet.js Wrocław');
  });

  it('treats unavailable upcoming events as an empty list', async () => {
    const handler = await loadHandler({ upcoming: null, past: [] });

    const res = await handler({
      query: { when: 'upcoming', additional: '0' },
      headers: {},
    });
    expect(res.count).toBe(0);
    expect(res.events).toEqual([]);
  });

  it('returns past events newest first in { updatedAt, count, events }', async () => {
    const handler = await loadHandler({
      upcoming: [],
      past: [
        makeEvent(1, '01.02.2026'),
        makeEvent(2, '01.04.2026'),
        makeEvent(3, '15.01.2026'),
      ],
    });

    const res = await handler({ query: { when: 'past' }, headers: {} });

    expect(res.count).toBe(3);
    expect(res.events.map(({ id }) => id)).toEqual([2, 1, 3]);
  });
});
