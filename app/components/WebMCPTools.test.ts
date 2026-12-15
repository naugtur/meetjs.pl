import { renderSuspended } from '@nuxt/test-utils/runtime';
import { cleanup } from '@testing-library/vue';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type {
  ModelContext,
  WebMCPDiscountItem,
  WebMCPToolDescriptor,
  WebMCPToolResult,
} from '~~/src/types/webmcp';
import WebMCPTools from './WebMCPTools.vue';

const sampleDiscounts: WebMCPDiscountItem[] = [
  {
    id: 'conf-pl',
    name: 'JS Conf Poland',
    category: 'events',
    message: '20% off',
    country: 'Poland',
    city: 'Warsaw',
    discountCode: 'MEETJS20',
    ticketLink: 'https://example.com/pl',
    expiresAt: '2027-06-01T00:00:00Z',
  },
  {
    id: 'tool-1',
    name: 'DevTool Pro',
    category: 'software',
    message: 'Free month',
    discountCode: 'MEETJSFREE',
    ticketLink: 'https://example.com/tool',
    expiresAt: '2027-12-31T00:00:00Z',
  },
];

describe('WebMCPTools', () => {
  const registeredTools = new Map<string, WebMCPToolDescriptor>();
  const signals = new Map<string, AbortSignal | undefined>();

  beforeEach(() => {
    registeredTools.clear();
    signals.clear();
    useLanguage().value = 'en';
    useLanguageCookie().value = undefined;

    const modelContext: ModelContext = {
      registerTool: (descriptor, options) => {
        registeredTools.set(
          descriptor.name,
          descriptor as WebMCPToolDescriptor,
        );
        signals.set(descriptor.name, options?.signal);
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

  const parseResult = (result: unknown) => {
    const typed = result as WebMCPToolResult;
    return {
      isError: typed.isError ?? false,
      data: JSON.parse(typed.content[0]!.text),
    };
  };

  it('registers global tools and aborts all signals on unmount', async () => {
    const { unmount } = await renderSuspended(WebMCPTools, {
      props: { activeDiscounts: sampleDiscounts },
    });

    expect([...registeredTools.keys()]).toEqual([
      'list_cities',
      'find_nearest_city',
      'get_discounts',
      'navigate_to_page',
      'switch_language',
    ]);

    unmount();

    for (const signal of signals.values()) {
      expect(signal?.aborted).toBe(true);
    }
  });

  it('filters cities by status and finds the nearest city to Warsaw', async () => {
    await renderSuspended(WebMCPTools, {
      props: { activeDiscounts: sampleDiscounts },
    });

    const listTool = registeredTools.get('list_cities')!;
    const activeCities = parseResult(
      await listTool.execute({ status: 'active' }),
    );
    expect(activeCities.data.count).toBeGreaterThan(0);
    expect(
      activeCities.data.cities.every(
        (city: { status: string }) => city.status === 'active',
      ),
    ).toBe(true);

    const nearestTool = registeredTools.get('find_nearest_city')!;
    const nearest = parseResult(
      await nearestTool.execute({
        latitude: 52.23,
        longitude: 21.01,
        limit: 2,
      }),
    );
    expect(nearest.isError).toBe(false);
    expect(nearest.data.nearest.name).toBe('Warszawa');
    expect(nearest.data.candidates).toHaveLength(2);
  });

  it('filters discounts by category and country', async () => {
    await renderSuspended(WebMCPTools, {
      props: { activeDiscounts: sampleDiscounts },
    });

    const discountsTool = registeredTools.get('get_discounts')!;
    const eventsInPoland = parseResult(
      await discountsTool.execute({ category: 'events', country: 'poland' }),
    );
    expect(eventsInPoland.data.count).toBe(1);
    expect(eventsInPoland.data.discounts[0].id).toBe('conf-pl');

    const softwareOnly = parseResult(
      await discountsTool.execute({ category: 'software' }),
    );
    expect(softwareOnly.data.count).toBe(1);
    expect(softwareOnly.data.discounts[0].id).toBe('tool-1');
  });

  it('navigates only to allowed internal routes and rejects unsafe URLs', async () => {
    const pushSpy = vi.spyOn(useRouter(), 'push').mockResolvedValue(undefined);

    await renderSuspended(WebMCPTools, {
      props: { activeDiscounts: sampleDiscounts },
    });

    const navTool = registeredTools.get('navigate_to_page')!;

    const ok = parseResult(
      await navTool.execute({ path: '/events?city=Warszawa' }),
    );
    expect(ok.isError).toBe(false);
    expect(pushSpy).toHaveBeenCalledWith('/events?city=Warszawa');

    const blockedExternal = parseResult(
      await navTool.execute({ path: '//evil.example.com' }),
    );
    expect(blockedExternal.isError).toBe(true);

    const blockedUnknown = parseResult(
      await navTool.execute({ path: '/non-existent-admin' }),
    );
    expect(blockedUnknown.isError).toBe(true);
    expect(pushSpy).toHaveBeenCalledTimes(1);
  });

  it('switches language via Nuxt state and rejects unsupported locales', async () => {
    await renderSuspended(WebMCPTools, {
      props: { activeDiscounts: sampleDiscounts },
    });

    const langTool = registeredTools.get('switch_language')!;

    const same = parseResult(await langTool.execute({ locale: 'en' }));
    expect(same.data.changed).toBe(false);
    expect(useLanguage().value).toBe('en');

    const invalid = parseResult(await langTool.execute({ locale: 'de' }));
    expect(invalid.isError).toBe(true);

    const switched = parseResult(await langTool.execute({ locale: 'pl' }));
    expect(switched.isError).toBe(false);
    expect(switched.data.changed).toBe(true);
    expect(useLanguage().value).toBe('pl');
    expect(useLanguageCookie().value).toBe('pl');
  });
});
