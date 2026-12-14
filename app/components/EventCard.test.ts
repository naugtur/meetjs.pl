import { renderSuspended } from '@nuxt/test-utils/runtime';
import { cleanup, screen } from '@testing-library/vue';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { EventType } from '~~/src/types/event';
import EventCard from './EventCard.vue';

// Base mock event data (modify as needed)
const baseEvent: EventType = {
  id: 1,
  date_add: 1713200000,
  date: 'DD.MM.YYYY', // Will be overridden
  time: 'HH:MM', // Will be overridden
  name: 'Test Event Name',
  type: 'Meetup',
  url: '/test-event',
  rsvp: 'https://example.com/rsvp',
  city: 'Test City',
  address: '123 Test St',
  image: '',
  serie: 'Test Series',
  topic: ['Testing', 'Vue'],
};

const renderEvent = (event: EventType) =>
  renderSuspended(EventCard, { props: { event } });

const eventAt = (
  date: string,
  time: string,
  overrides: Partial<EventType> = {},
) => ({ ...baseEvent, date, time, ...overrides });

describe('EventCard', () => {
  // A fixed "now" for consistent relative times: noon in Poland
  const mockNow = new Date('2025-04-16T12:00:00+02:00');

  beforeEach(() => {
    // Only Date is faked: the Nuxt test app relies on real timers
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(mockNow);
  });

  afterEach(() => {
    vi.useRealTimers();
    cleanup();
  });

  it('renders an upcoming event today', async () => {
    const event = eventAt('16.04.2025', '14:00'); // Today, 2 hours from now

    await renderEvent(event);

    expect(screen.getByText(event.name)).toBeInTheDocument();
    expect(screen.getByText(`${event.date} (Wednesday)`)).toBeInTheDocument();
    expect(screen.getByText(event.time)).toBeInTheDocument();
    expect(screen.getByText(event.address!)).toBeInTheDocument();
    expect(screen.getByText(event.city)).toBeInTheDocument();
    expect(
      screen.getByText(/^🎯 Today! Starts in about 2 hours$/),
    ).toBeInTheDocument();
    expect(screen.getByTestId('event-card-wrapper')).toHaveClass(
      'border-yellow-500',
    );
    expect(screen.getByRole('link', { name: /rsvp/i })).toBeInTheDocument();
  });

  it('renders an event in progress', async () => {
    await renderEvent(eventAt('16.04.2025', '11:00')); // Started an hour ago

    expect(
      screen.getByText("🎉 Live now! Why aren't you here?"),
    ).toBeInTheDocument();
    expect(screen.getByTestId('event-card-wrapper')).toHaveClass(
      'border-purple',
    );
    expect(
      screen.queryByRole('link', { name: /rsvp/i }),
    ).not.toBeInTheDocument();
  });

  it('renders a future event (not today)', async () => {
    await renderEvent(eventAt('17.04.2025', '14:00')); // Tomorrow at 2 PM

    expect(screen.getByText(/^Starts in (about )?1 day$/)).toBeInTheDocument();
    const card = screen.getByTestId('event-card-wrapper');
    expect(card).not.toHaveClass('border-purple');
    expect(card).not.toHaveClass('border-yellow-500');
    expect(screen.getByRole('link', { name: /rsvp/i })).toBeInTheDocument();
  });

  it('renders a past event', async () => {
    await renderEvent(eventAt('15.04.2025', '14:00')); // Yesterday at 2 PM

    expect(screen.getByText('Event ended')).toBeInTheDocument();
    const card = screen.getByTestId('event-card-wrapper');
    expect(card).not.toHaveClass('border-purple');
    expect(card).not.toHaveClass('border-yellow-500');
    expect(
      screen.queryByRole('link', { name: /rsvp/i }),
    ).not.toBeInTheDocument();
  });

  it('shows "Location TBA" when the address is missing', async () => {
    await renderEvent(
      eventAt('17.04.2025', '14:00', { address: null, city: 'Known City' }),
    );

    expect(screen.getByText('Location TBA')).toBeInTheDocument();
    // The city is only shown together with an address
    expect(screen.queryByText('Known City')).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: /rsvp/i })).toBeInTheDocument();
  });

  it('marks conferences and links to registration', async () => {
    await renderEvent(eventAt('19.04.2025', '12:00', { type: 'Konferencja' }));

    expect(screen.getByTestId('event-card-wrapper')).toHaveClass(
      'border-amber-400',
    );
    expect(screen.getByText('Conference')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /register/i })).toBeInTheDocument();
  });

  it('handles an upcoming HH:MM-HH:MM time range', async () => {
    await renderEvent(eventAt('16.04.2025', '14:00-17:30'));

    expect(
      screen.getByText(/^🎯 Today! Starts in about 2 hours$/),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /rsvp/i })).toBeInTheDocument();
  });

  it('ends an event at the end of its time range', async () => {
    // Ended 30 minutes before mockNow, despite being < 3h after the start
    await renderEvent(eventAt('16.04.2025', '10:00-11:30'));

    expect(screen.getByText('Event ended')).toBeInTheDocument();
    expect(
      screen.queryByRole('link', { name: /rsvp/i }),
    ).not.toBeInTheDocument();
  });
});
