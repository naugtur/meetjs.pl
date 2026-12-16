<script lang="ts">
import type { PropType } from 'vue';
import { createTextToolResult } from '~~/src/lib/webmcp';
import type { EventType } from '~~/src/types/event';
import { isConferenceEvent } from '~~/src/utils/eventUtils';

const normalizeCity = (value: string): string =>
  value
    .trim()
    .toLowerCase()
    .replace(/ł/g, 'l')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

const filterByCity = (events: EventType[], city?: string): EventType[] => {
  const trimmed = city?.trim();
  if (!trimmed) return events;

  if (trimmed.toLowerCase() === 'summit') {
    return events.filter((event) => isConferenceEvent(event.type));
  }

  const normalized = normalizeCity(trimmed);
  return events.filter((event) => normalizeCity(event.city) === normalized);
};

const serializeEvent = (event: EventType) => ({
  id: event.id,
  name: event.name,
  type: event.type,
  date: event.date,
  time: event.time,
  city: event.city,
  address: event.address,
  url: event.url,
  rsvp: event.rsvp,
  topic: event.topic,
});

export default defineComponent({
  name: 'EventsWebMCPTools',
  props: {
    upcomingEvents: {
      type: Array as PropType<EventType[]>,
      required: true,
    },
    pastEvents: {
      type: Array as PropType<EventType[]>,
      required: true,
    },
    activeFilter: {
      type: String as PropType<string | null>,
      default: null,
    },
  },
  setup(props) {
    const router = useRouter();

    useWebMCPTool<{ timeframe?: string; city?: string; limit?: number }>({
      name: 'get_events',
      title: 'Get meet.js Events',
      description:
        'Retrieve upcoming and/or past meet.js meetups, workshops, webinars, and conferences currently loaded on the /events page. Supports optional filtering by city name, "On-line", or "summit".',
      inputSchema: {
        type: 'object',
        properties: {
          timeframe: {
            type: 'string',
            description:
              'Which events to return: "upcoming" (default), "past", or "all".',
            enum: ['upcoming', 'past', 'all'],
          },
          city: {
            type: 'string',
            description:
              'Optional filter by city name (e.g., "Warszawa", "Kraków", "Poznań"), "On-line", or "summit" for conferences.',
          },
          limit: {
            type: 'integer',
            description:
              'Optional maximum number of events to return per list (default 20, max 100).',
            minimum: 1,
            maximum: 100,
          },
        },
        additionalProperties: false,
      },
      annotations: {
        readOnlyHint: true,
        idempotentHint: true,
      },
      execute: ({ timeframe = 'upcoming', city, limit = 20 }) => {
        const maxItems = Math.min(Math.max(1, Math.trunc(limit)), 100);
        const filteredUpcoming = filterByCity(props.upcomingEvents, city);
        const filteredPast = filterByCity(props.pastEvents, city);

        if (timeframe === 'past') {
          return createTextToolResult({
            timeframe: 'past',
            cityFilter: city ?? null,
            activePageFilter: props.activeFilter,
            totalMatches: filteredPast.length,
            events: filteredPast.slice(0, maxItems).map(serializeEvent),
          });
        }

        if (timeframe === 'all') {
          return createTextToolResult({
            timeframe: 'all',
            cityFilter: city ?? null,
            activePageFilter: props.activeFilter,
            upcomingCount: filteredUpcoming.length,
            pastCount: filteredPast.length,
            upcoming: filteredUpcoming.slice(0, maxItems).map(serializeEvent),
            past: filteredPast.slice(0, maxItems).map(serializeEvent),
          });
        }

        return createTextToolResult({
          timeframe: 'upcoming',
          cityFilter: city ?? null,
          activePageFilter: props.activeFilter,
          totalMatches: filteredUpcoming.length,
          events: filteredUpcoming.slice(0, maxItems).map(serializeEvent),
        });
      },
    });

    useWebMCPTool<{ city?: string }>({
      name: 'filter_events_view',
      title: 'Filter Events Page by City',
      description:
        'Update the visible filter on the /events page to show events for a specific city (e.g., "Warszawa", "Kraków", "On-line", "summit"), or pass an empty string to show all cities.',
      inputSchema: {
        type: 'object',
        properties: {
          city: {
            type: 'string',
            description:
              'City name to filter the /events view by (e.g., "Warszawa", "Gdańsk", "On-line", "summit"). Omit or pass empty string to clear the filter.',
          },
        },
        additionalProperties: false,
      },
      annotations: {
        readOnlyHint: false,
        idempotentHint: true,
      },
      execute: ({ city }) => {
        const trimmed = city?.trim() ?? '';
        const targetUrl = trimmed
          ? `/events?city=${encodeURIComponent(trimmed)}`
          : '/events';

        void router.replace(
          trimmed
            ? { path: '/events', query: { city: trimmed } }
            : { path: '/events' },
        );

        const matchingUpcoming = filterByCity(props.upcomingEvents, trimmed);
        const matchingPast = filterByCity(props.pastEvents, trimmed);

        return createTextToolResult({
          appliedFilter: trimmed || null,
          url: targetUrl,
          upcomingMatches: matchingUpcoming.length,
          pastMatches: matchingPast.length,
        });
      },
    });

    return () => null;
  },
});
</script>
