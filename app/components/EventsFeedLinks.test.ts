import { renderSuspended } from '@nuxt/test-utils/runtime';
import { cleanup, fireEvent, screen, waitFor } from '@testing-library/vue';
import { afterEach, describe, expect, it, vi } from 'vitest';
import EventsFeedLinks from './EventsFeedLinks.vue';

const renderFeedLinks = (props: { city?: string | null; siteUrl?: string }) =>
  renderSuspended(EventsFeedLinks, { props });

describe('EventsFeedLinks', () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it('renders global webcal subscription, Google Calendar, and JSON API links when no city is selected', async () => {
    await renderFeedLinks({ siteUrl: 'https://meetjs.pl' });

    const subscribeLink = screen.getByRole('link', {
      name: 'Subscribe to calendar',
    });
    expect(subscribeLink).toHaveAttribute(
      'href',
      'webcal://meetjs.pl/api/events.ics',
    );
    expect(subscribeLink).not.toHaveAttribute('download');

    const googleLink = screen.getByRole('link', {
      name: 'Google Calendar',
    });
    expect(googleLink).toHaveAttribute(
      'href',
      `https://calendar.google.com/calendar/r?cid=${encodeURIComponent('webcal://meetjs.pl/api/events.ics')}`,
    );

    const jsonLink = screen.getByRole('link', {
      name: 'JSON API',
    });
    expect(jsonLink).toHaveAttribute('href', '/api/events');
  });

  it('scopes webcal subscription, Google Calendar, and JSON API links to the selected city', async () => {
    await renderFeedLinks({ city: 'Wrocław', siteUrl: 'https://meetjs.pl' });

    const expectedWebcal =
      'webcal://meetjs.pl/api/events.ics?city=Wroc%C5%82aw';

    const subscribeLink = screen.getByRole('link', {
      name: 'Subscribe to Wrocław calendar',
    });
    expect(subscribeLink).toHaveAttribute('href', expectedWebcal);
    expect(subscribeLink).not.toHaveAttribute('download');

    const googleLink = screen.getByRole('link', {
      name: 'Google Calendar',
    });
    expect(googleLink).toHaveAttribute(
      'href',
      `https://calendar.google.com/calendar/r?cid=${encodeURIComponent(expectedWebcal)}`,
    );

    const jsonLink = screen.getByRole('link', {
      name: 'JSON API',
    });
    expect(jsonLink).toHaveAttribute('href', '/api/events?city=Wroc%C5%82aw');
  });

  it('copies the subscription URL and announces status outside the button without disabling it', async () => {
    const writeText = vi.fn(() => Promise.resolve());
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    });

    await renderFeedLinks({ city: 'Warszawa', siteUrl: 'https://meetjs.pl' });

    const copyBtn = screen.getByRole('button', {
      name: 'Copy calendar URL',
    });
    const statusRegion = screen.getByRole('status');
    expect(copyBtn.contains(statusRegion)).toBe(false);

    await fireEvent.click(copyBtn);

    await waitFor(() => {
      expect(writeText).toHaveBeenCalledWith(
        'https://meetjs.pl/api/events.ics?city=Warszawa',
      );
      expect(statusRegion.textContent).toContain('Copied');
    });
    expect(copyBtn).not.toBeDisabled();
  });

  it('announces failure when clipboard write rejects', async () => {
    const writeText = vi.fn(() => Promise.reject(new Error('denied')));
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    });

    await renderFeedLinks({ siteUrl: 'https://meetjs.pl' });

    await fireEvent.click(
      screen.getByRole('button', {
        name: 'Copy calendar URL',
      }),
    );

    await waitFor(() => {
      expect(screen.getByRole('status').textContent).toContain('Copy failed');
    });
  });
});
