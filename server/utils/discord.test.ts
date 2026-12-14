import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const SERVER_ID = '735954756169760768';

/**
 * Imports the module with stubs for the Nitro auto-imports it uses (the
 * cached function runs uncached) and a fetch returning the given response.
 */
const loadDiscord = async (response: Partial<Response>) => {
  const fetchMock = vi.fn(() =>
    Promise.resolve({ ok: true, status: 200, ...response } as Response),
  );
  vi.stubGlobal('defineCachedFunction', (fn: unknown) => fn);
  vi.stubGlobal('useServerEnv', () => ({ DISCORD_SERVER_ID: SERVER_ID }));
  vi.stubGlobal('fetch', fetchMock);
  const { getDiscordServerData } = await import('./discord');
  return { getDiscordServerData, fetchMock };
};

const widgetResponse = (widget: unknown) => ({
  json: () => Promise.resolve(widget),
});

beforeEach(() => {
  vi.resetModules();
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('getDiscordServerData', () => {
  it('returns validated server data and passes an AbortSignal', async () => {
    const { getDiscordServerData, fetchMock } = await loadDiscord(
      widgetResponse({
        id: SERVER_ID,
        name: 'meet.js Poland',
        instant_invite: 'https://discord.com/invite/abc',
        presence_count: 54,
      }),
    );

    expect(await getDiscordServerData()).toEqual({
      id: SERVER_ID,
      name: 'meet.js Poland',
      member_count: 54,
      invite_url: 'https://discord.com/invite/abc',
    });
    expect(fetchMock).toHaveBeenCalledWith(
      `https://discord.com/api/guilds/${SERVER_ID}/widget.json`,
      { signal: expect.any(AbortSignal) },
    );
  });

  it('accepts a null instant_invite', async () => {
    const { getDiscordServerData } = await loadDiscord(
      widgetResponse({
        id: SERVER_ID,
        name: 'meet.js Poland',
        instant_invite: null,
        presence_count: 12,
      }),
    );

    const result = await getDiscordServerData();
    expect(result?.invite_url).toBeNull();
    expect(result?.member_count).toBe(12);
  });

  it('returns null for an invalid payload', async () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const { getDiscordServerData } = await loadDiscord(
      widgetResponse({ unexpected: true }),
    );

    expect(await getDiscordServerData()).toBeNull();
    expect(errorSpy).toHaveBeenCalled();
  });

  it('returns null for a non-OK response', async () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const { getDiscordServerData } = await loadDiscord({
      ok: false,
      status: 503,
    });

    expect(await getDiscordServerData()).toBeNull();
    expect(errorSpy).toHaveBeenCalled();
  });
});
