import { renderSuspended } from '@nuxt/test-utils/runtime';
import { cleanup } from '@testing-library/vue';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { EventType } from '~~/src/types/event';
import type {
  ModelContext,
  WebMCPToolDescriptor,
  WebMCPToolResult,
} from '~~/src/types/webmcp';
import EventsWebMCPTools from './EventsWebMCPTools.vue';

const upcomingEvents: EventType[] = [
  {
    id: 1,
    date_add: 1700000000,
    date: '15.01.2027',
    time: '18:00',
    name: 'meet.js Łódź #50',
    type: 'Meetup',
    url: 'https://crossweb.pl/event/1',
    rsvp: 'https://crossweb.pl/rsvp/1',
    city: 'Łódź',
    address: 'Piotrkowska 1',
    image: '',
    serie: 'meet.js',
    topic: ['JavaScript', 'WebMCP'],
  },
  {
    id: 2,
    date_add: 1700000001,
    date: '20.02.2027',
    time: '09:00',
    name: 'meet.js Summit 2027',
    type: 'Conference',
    url: 'https://summit.meetjs.pl',
    rsvp: 'https://summit.meetjs.pl/tickets',
    city: 'Warszawa',
    address: 'PGE Narodowy',
    image: '',
    serie: 'meet.js',
    topic: ['TypeScript'],
  },
];

const pastEvents: EventType[] = [
  {
    id: 3,
    date_add: 1690000000,
    date: '10.10.2026',
    time: '18:00',
    name: 'meet.js Warszawa #99',
    type: 'Spotkanie',
    url: 'https://crossweb.pl/event/3',
    rsvp: 'https://crossweb.pl/rsvp/3',
    city: 'Warszawa',
    address: 'Centrum',
    image: '',
    serie: 'meet.js',
    topic: ['React'],
  },
];

describe('EventsWebMCPTools', () => {
  const registeredTools = new Map<string, WebMCPToolDescriptor>();

  beforeEach(() => {
    registeredTools.clear();

    const modelContext: ModelContext = {
      registerTool: (descriptor) => {
        registeredTools.set(
          descriptor.name,
          descriptor as WebMCPToolDescriptor,
        );
      },
    };

    Object.defineProperty(document, 'modelContext', {
      value: modelContext,
      configurable: true,
    });
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
    Object.defineProperty(document, 'modelContext', {
      value: undefined,
      configurable: true,
    });
  });

  const parseResult = (result: unknown) =>
    JSON.parse((result as WebMCPToolResult).content[0]!.text);

  it('queries events with diacritic-insensitive city and summit filters', async () => {
    await renderSuspended(EventsWebMCPTools, {
      props: {
        upcomingEvents,
        pastEvents,
        activeFilter: null,
      },
    });

    const getEventsTool = registeredTools.get('get_events')!;

    const lodz = parseResult(
      await getEventsTool.execute({ timeframe: 'upcoming', city: 'Lodz' }),
    );
    expect(lodz.totalMatches).toBe(1);
    expect(lodz.events[0].name).toBe('meet.js Łódź #50');

    const summit = parseResult(
      await getEventsTool.execute({ timeframe: 'upcoming', city: 'summit' }),
    );
    expect(summit.totalMatches).toBe(1);
    expect(summit.events[0].name).toBe('meet.js Summit 2027');

    const all = parseResult(await getEventsTool.execute({ timeframe: 'all' }));
    expect(all.upcomingCount).toBe(2);
    expect(all.pastCount).toBe(1);
  });

  it('updates the /events page filter via router.replace', async () => {
    const replaceSpy = vi
      .spyOn(useRouter(), 'replace')
      .mockResolvedValue(undefined);

    await renderSuspended(EventsWebMCPTools, {
      props: {
        upcomingEvents,
        pastEvents,
        activeFilter: null,
      },
    });

    const filterTool = registeredTools.get('filter_events_view')!;

    const filtered = parseResult(
      await filterTool.execute({ city: 'Warszawa' }),
    );
    expect(replaceSpy).toHaveBeenCalledWith({
      path: '/events',
      query: { city: 'Warszawa' },
    });
    expect(filtered.upcomingMatches).toBe(1);
    expect(filtered.pastMatches).toBe(1);

    const cleared = parseResult(await filterTool.execute({ city: '' }));
    expect(replaceSpy).toHaveBeenCalledWith({ path: '/events' });
    expect(cleared.appliedFilter).toBeNull();
  });
});
