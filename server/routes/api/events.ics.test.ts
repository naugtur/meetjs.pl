import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { EventType } from '~~/src/types/event';

type Handler = (event: {
  query: Record<string, string>;
  headers: Record<string, string>;
}) => Promise<string>;

const mockEvents: EventType[] = [
  {
    id: 101,
    date_add: 0,
    date: '01.12.2026',
    time: '18:00',
    name: 'pub.meet.js',
    type: 'Spotkanie',
    url: 'https://crossweb.pl/wydarzenia/pub-meet-js/',
    rsvp: 'https://crossweb.pl/wydarzenia/pub-meet-js/',
    city: 'Warszawa',
    address: 'Henryka Sienkiewicza 4',
    image: '',
    serie: 'meet.js',
    topic: ['JavaScript'],
  },
];

const loadHandler = async () => {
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
  vi.doMock('../../utils/crossweb', () => ({
    getEvents: vi.fn(() => Promise.resolve(mockEvents)),
  }));
  vi.doMock('~~/src/content/additionalEvents', () => ({
    ADDITIONAL_EVENTS: [],
  }));
  return (await import('./events.ics.get')).default as unknown as Handler;
};

describe('GET /api/events.ics', () => {
  beforeEach(() => {
    vi.resetModules();
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date('2026-11-21T12:00:00Z'));
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('returns an RFC 5545 text/calendar feed with CORS headers', async () => {
    const handler = await loadHandler();
    const ctx = { query: {}, headers: {} as Record<string, string> };

    const text = await handler(ctx);

    expect(ctx.headers['Content-Type']).toBe('text/calendar; charset=utf-8');
    expect(ctx.headers['Content-Disposition']).toBe(
      'inline; filename="meetjs-events.ics"',
    );
    expect(ctx.headers['Access-Control-Allow-Origin']).toBe('*');
    expect(text).toContain('BEGIN:VCALENDAR');
    expect(text).toContain('SUMMARY:pub.meet.js');
    expect(text).toContain('UID:event-101@meetjs.pl');
  });

  it('customizes calendar name and filename when filtered by city', async () => {
    const handler = await loadHandler();
    const ctx = {
      query: { city: 'Warszawa' },
      headers: {} as Record<string, string>,
    };

    const text = await handler(ctx);

    expect(ctx.headers['Content-Disposition']).toBe(
      'inline; filename="meetjs-warszawa-events.ics"',
    );
    expect(text).toContain('X-WR-CALNAME:meet.js Warszawa Events');
  });
});
