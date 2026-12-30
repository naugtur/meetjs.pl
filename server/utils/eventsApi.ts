import { ADDITIONAL_EVENTS } from '~~/src/content/additionalEvents';
import type { EventType } from '~~/src/types/event';
import { normalizeFilterValue } from '~~/src/utils/eventsFeed';
import {
  filterUpcomingEvents,
  isConferenceEvent,
} from '~~/src/utils/eventUtils';
import { getEvents } from './crossweb';

export const PUBLIC_API_HEADERS: Record<string, string> = {
  'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
  'Access-Control-Allow-Origin': '*',
};

export interface EventsQueryOptions {
  city?: string | null;
  type?: string | null;
  includeAdditional?: boolean;
}

export const filterEventsByQuery = (
  events: EventType[],
  options: Pick<EventsQueryOptions, 'city' | 'type'> = {},
): { events: EventType[]; cityParam: string | null } => {
  const cityParam = options.city?.trim() || null;
  const typeParam = options.type?.trim() || null;

  let filtered = events;

  if (cityParam) {
    const normalizedCity = normalizeFilterValue(cityParam);
    if (normalizedCity === 'summit') {
      filtered = filtered.filter((event) => isConferenceEvent(event.type));
    } else {
      filtered = filtered.filter(
        (event) => normalizeFilterValue(event.city) === normalizedCity,
      );
    }
  }

  if (typeParam) {
    const normalizedType = normalizeFilterValue(typeParam);
    filtered = filtered.filter(
      (event) => normalizeFilterValue(event.type) === normalizedType,
    );
  }

  return { events: filtered, cityParam };
};

export const getPublicUpcomingEvents = async (
  options: EventsQueryOptions = {},
): Promise<{ events: EventType[]; cityParam: string | null }> => {
  const apiEvents = (await getEvents('upcoming')) ?? [];
  const merged =
    options.includeAdditional === false
      ? apiEvents
      : [...apiEvents, ...ADDITIONAL_EVENTS];
  const upcoming = filterUpcomingEvents(merged);

  // Deduplicate by id in case an event exists in both sources
  const seen = new Set<number>();
  const uniqueUpcoming = upcoming.filter((event) => {
    if (seen.has(event.id)) return false;
    seen.add(event.id);
    return true;
  });

  return filterEventsByQuery(uniqueUpcoming, options);
};
