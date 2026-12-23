import { sortEventsByDate } from '~~/src/utils/eventUtils';
import { getEvents } from '../utils/crossweb';
import {
  filterEventsByQuery,
  getPublicUpcomingEvents,
  PUBLIC_API_HEADERS,
} from '../utils/eventsApi';

const asString = (value: unknown): string | null =>
  typeof value === 'string' ? value : null;

/**
 * GET /api/events?when=upcoming|past[&additional=0][&city=...][&type=...]
 *
 * Returns `{ updatedAt, count, events }` with public caching and CORS headers.
 * Upcoming: Crossweb events plus ADDITIONAL_EVENTS (unless additional=0),
 * filtered to today … +6 months with in-progress events first, deduplicated by id.
 * Past: Crossweb past events, newest first.
 */
export default defineEventHandler(async (event) => {
  const query = getQuery(event);
  const when = asString(query.when);
  const additional = asString(query.additional);
  const city = asString(query.city);
  const type = asString(query.type);

  setResponseHeaders(event, PUBLIC_API_HEADERS);

  if (when === 'past') {
    const past = sortEventsByDate((await getEvents('past')) ?? [], false);
    const { events } = filterEventsByQuery(past, { city, type });
    return {
      updatedAt: new Date().toISOString(),
      count: events.length,
      events,
    };
  }

  const { events } = await getPublicUpcomingEvents({
    city,
    type,
    includeAdditional: additional !== '0',
  });

  return {
    updatedAt: new Date().toISOString(),
    count: events.length,
    events,
  };
});
