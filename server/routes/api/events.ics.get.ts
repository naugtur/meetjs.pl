import { getIcsFilename } from '~~/src/utils/eventsFeed';
import {
  getPublicUpcomingEvents,
  PUBLIC_API_HEADERS,
} from '../../utils/eventsApi';
import { buildEventsIcal } from '../../utils/ical';

const asString = (value: unknown): string | null =>
  typeof value === 'string' ? value : null;

export default defineEventHandler(async (event) => {
  const query = getQuery(event);
  const city = asString(query.city);
  const type = asString(query.type);

  const { events, cityParam } = await getPublicUpcomingEvents({ city, type });

  const calendarName = cityParam
    ? `meet.js ${cityParam} Events`
    : 'meet.js Poland Events';
  const filename = getIcsFilename(cityParam);

  setResponseHeaders(event, {
    ...PUBLIC_API_HEADERS,
    'Content-Type': 'text/calendar; charset=utf-8',
    'Content-Disposition': `inline; filename="${filename}"`,
  });

  return buildEventsIcal(events, { calendarName });
});
