import { renderSuspended } from '@nuxt/test-utils/runtime';
import { cleanup, fireEvent, screen } from '@testing-library/vue';
import { track } from '@vercel/analytics';
import { afterEach, describe, expect, it, vi } from 'vitest';
import DiscordInviteLink from './DiscordInviteLink.vue';

vi.mock('@vercel/analytics', () => ({
  track: vi.fn(),
}));

describe('DiscordInviteLink', () => {
  afterEach(() => {
    cleanup();
    vi.clearAllMocks();
  });

  it('renders the Discord invite link and tracks clicks', async () => {
    await renderSuspended(DiscordInviteLink, {
      props: { href: 'https://discord.gg/example' },
    });

    const link = screen.getByRole('link', { name: 'Join Server' });
    expect(link).toHaveAttribute('href', 'https://discord.gg/example');

    await fireEvent.click(link);

    expect(track).toHaveBeenCalledTimes(1);
    expect(track).toHaveBeenCalledWith('click_discord_invite');
  });
});
