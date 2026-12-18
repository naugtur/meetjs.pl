import { EventSchema, type EventType } from '~~/src/types/event';
import { SpeakerSchema, type SpeakerType } from '~~/src/types/speaker';
import { changeCityName } from '~~/src/utils/changeCityName';
import {
  MOCK_PAST_EVENTS,
  MOCK_UPCOMING_EVENTS,
} from '~~/src/utils/eventsMock';
import { isDevelopment } from '~~/src/utils/isDevelopment';
import { MOCK_SPEAKERS } from '~~/src/utils/speakersMock';

export type EventsKind = 'upcoming' | 'past';

const CROSSWEB_TIMEOUT_MS = 10_000;
const ONE_DAY = 60 * 60 * 24;
const ONE_HOUR = 60 * 60;

const isPlaceholderToken = (token: string | undefined): boolean =>
  !token ||
  token.includes('<') ||
  token.includes('>') ||
  token.startsWith('your_');

const looksLikeHtml = (body: string): boolean => {
  const normalized = body.trimStart().toLowerCase();
  return normalized.startsWith('<!doctype') || normalized.includes('<html');
};

const formatHttpError = (
  label: string,
  status: number,
  statusText: string,
  body: string,
): Error =>
  new Error(
    `${label} returned ${status} ${statusText}` +
      (looksLikeHtml(body)
        ? ' (HTML response, likely a Cloudflare/WAF challenge)'
        : `: ${body.slice(0, 200)}`),
  );

/**
 * Validates Crossweb events entry-by-entry so one malformed record does not
 * drop valid siblings. Throws if all entries in a non-empty payload fail.
 */
export const parseCrosswebEvents = (
  raw: unknown,
  label = 'fetchCrosswebEvents',
): EventType[] => {
  if (raw === null) {
    return [];
  }

  if (typeof raw !== 'object' || Array.isArray(raw)) {
    throw new Error(`[${label}] Expected an object map of events or null`);
  }

  const entries = Object.entries(raw as Record<string, unknown>);
  if (entries.length === 0) {
    return [];
  }

  const validEvents: EventType[] = [];
  for (const [key, value] of entries) {
    const parsed = EventSchema.safeParse(value);
    if (parsed.success) {
      validEvents.push(changeCityName(parsed.data));
    } else {
      console.warn(
        `[${label}] Skipping invalid event "${key}":`,
        parsed.error.issues
          .map((issue) => `${issue.path.join('.')}: ${issue.message}`)
          .join(', '),
      );
    }
  }

  if (validEvents.length === 0) {
    throw new Error(
      `[${label}] None of the ${entries.length} entries matched EventSchema`,
    );
  }

  return validEvents;
};

/**
 * Validates Crossweb speakers entry-by-entry so one malformed record does not
 * drop valid siblings. Throws if all entries in a non-empty payload fail.
 */
export const parseCrosswebSpeakers = (
  raw: unknown,
  label = 'fetchCrosswebSpeakers',
): SpeakerType[] => {
  if (!Array.isArray(raw)) {
    throw new Error(`[${label}] Expected an array of speakers`);
  }

  if (raw.length === 0) {
    return [];
  }

  const validSpeakers: SpeakerType[] = [];
  for (let i = 0; i < raw.length; i++) {
    const parsed = SpeakerSchema.safeParse(raw[i]);
    if (parsed.success) {
      validSpeakers.push(parsed.data);
    } else {
      console.warn(
        `[${label}] Skipping invalid speaker at index ${i}:`,
        parsed.error.issues
          .map((issue) => `${issue.path.join('.')}: ${issue.message}`)
          .join(', '),
      );
    }
  }

  if (validSpeakers.length === 0) {
    throw new Error(
      `[${label}] None of the ${raw.length} entries matched SpeakerSchema`,
    );
  }

  return validSpeakers;
};

/** Fetches and validates Crossweb events. Throws on any failure. */
export const fetchCrosswebEvents = async (
  eventsApiUrl: string,
  kind: EventsKind,
): Promise<EventType[]> => {
  const url = new URL(eventsApiUrl);
  if (kind === 'past') url.searchParams.set('old', '1');

  const response = await fetch(url, {
    signal: AbortSignal.timeout(CROSSWEB_TIMEOUT_MS),
  });
  if (!response.ok) {
    const body = await response.text();
    throw formatHttpError(
      'Events API',
      response.status,
      response.statusText,
      body,
    );
  }
  return parseCrosswebEvents(await response.json(), `getEvents:${kind}`);
};

/** Fetches and validates Crossweb speakers. Throws on any failure. */
export const fetchCrosswebSpeakers = async (
  speakersApiUrl: string,
  speakersApiToken: string,
): Promise<SpeakerType[]> => {
  const response = await fetch(speakersApiUrl, {
    headers: { Authorization: `Basic ${speakersApiToken}` },
    signal: AbortSignal.timeout(CROSSWEB_TIMEOUT_MS),
  });
  if (!response.ok) {
    const body = await response.text();
    throw formatHttpError(
      'Speakers API',
      response.status,
      response.statusText,
      body,
    );
  }
  return parseCrosswebSpeakers(await response.json(), 'getSpeakers');
};

// Successful responses are cached (stale-while-revalidate); failures are not,
// and a failed refresh keeps serving the previous data.
const cachedUpcomingEvents = defineCachedFunction(
  () => fetchCrosswebEvents(useServerEnv().EVENTS_API_URL, 'upcoming'),
  {
    name: 'crossweb-events-upcoming',
    maxAge: ONE_HOUR,
    swr: true,
    getKey: () => 'upcoming',
  },
);

const cachedPastEvents = defineCachedFunction(
  () => fetchCrosswebEvents(useServerEnv().EVENTS_API_URL, 'past'),
  {
    name: 'crossweb-events-past',
    maxAge: ONE_DAY,
    swr: true,
    getKey: () => 'past',
  },
);

const cachedSpeakers = defineCachedFunction(
  () => {
    const env = useServerEnv();
    return fetchCrosswebSpeakers(
      env.SPEAKERS_API_URL!,
      env.SPEAKERS_API_TOKEN!,
    );
  },
  {
    name: 'crossweb-speakers',
    maxAge: ONE_HOUR,
    swr: true,
    getKey: () => 'all',
  },
);

/**
 * Crossweb events with the fallbacks of the Next.js site: mock events in
 * development, no events (upcoming: null, past: []) in production.
 */
export const getEvents = async (
  kind: EventsKind,
): Promise<EventType[] | null> => {
  try {
    return kind === 'past'
      ? await cachedPastEvents()
      : await cachedUpcomingEvents();
  } catch (error) {
    if (isDevelopment()) {
      console.warn(
        `[getEvents:${kind}] Failed to fetch or parse events, using mock data for development:`,
        error,
      );
      return (kind === 'past' ? MOCK_PAST_EVENTS : MOCK_UPCOMING_EVENTS).map(
        changeCityName,
      );
    }
    console.error(`[getEvents:${kind}] Error fetching events:`, error);
    return kind === 'past' ? [] : null;
  }
};

/** Crossweb speakers; mock speakers in development, [] in production on failure. */
export const getSpeakers = async (): Promise<SpeakerType[]> => {
  const env = useServerEnv();
  if (!env.SPEAKERS_API_URL || isPlaceholderToken(env.SPEAKERS_API_TOKEN)) {
    if (isDevelopment()) {
      console.warn(
        '[getSpeakers] Missing or placeholder SPEAKERS_API_TOKEN, returning mock data for development',
      );
      return MOCK_SPEAKERS;
    }
    return [];
  }
  try {
    return await cachedSpeakers();
  } catch (error) {
    if (isDevelopment()) {
      console.warn(
        '[getSpeakers] Failed to fetch or parse speakers, using mock data for development:',
        error,
      );
      return MOCK_SPEAKERS;
    }
    console.error('[getSpeakers] Failed to fetch or parse speakers:', error);
    return [];
  }
};
