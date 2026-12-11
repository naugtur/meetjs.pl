import { afterEach, describe, it, expect, vi } from 'vitest';
import type { EventType } from '../types/event';
import {
  filterUpcomingEvents,
  getEventDateRange,
  getEventWeekDay,
  isSamePolishDay,
} from './eventUtils';

describe('getEventDateRange', () => {
  it('parses single HH:MM time and defaults end to +3 hours', () => {
    const range = getEventDateRange({ date: '16.04.2025', time: '18:00' });

    // Polish summer time (UTC+2), whatever the machine's time zone
    expect(range?.start.toISOString()).toBe('2025-04-16T16:00:00.000Z');
    expect(range?.end.toISOString()).toBe('2025-04-16T19:00:00.000Z');
  });

  it('parses HH:MM-HH:MM time range and respects explicit end time', () => {
    const range = getEventDateRange({
      date: '16.04.2025',
      time: '18:00-21:30',
    });

    expect(range?.start.toISOString()).toBe('2025-04-16T16:00:00.000Z');
    expect(range?.end.toISOString()).toBe('2025-04-16T19:30:00.000Z');
  });

  it('follows Polish daylight saving time', () => {
    const startOf = (date: string, time: string) =>
      getEventDateRange({ date, time })?.start.toISOString();

    expect(startOf('16.12.2025', '18:00')).toBe('2025-12-16T17:00:00.000Z');
    // The clocks change on 30.03.2025 (2:00 → 3:00) and 26.10.2025 (3:00 → 2:00)
    expect(startOf('30.03.2025', '01:30')).toBe('2025-03-30T00:30:00.000Z');
    expect(startOf('30.03.2025', '03:30')).toBe('2025-03-30T01:30:00.000Z');
    expect(startOf('26.10.2025', '01:30')).toBe('2025-10-25T23:30:00.000Z');
    expect(startOf('26.10.2025', '03:30')).toBe('2025-10-26T02:30:00.000Z');
  });

  it('handles empty time string without producing Invalid Date', () => {
    const range = getEventDateRange({ date: '16.04.2025', time: '' });

    expect(range).not.toBeNull();
    expect(Number.isNaN(range?.start.getTime())).toBe(false);
    expect(Number.isNaN(range?.end.getTime())).toBe(false);
  });

  it('returns null for invalid dates', () => {
    expect(getEventDateRange({ date: 'invalid', time: '18:00' })).toBeNull();
    expect(getEventDateRange({ date: '99.99.2025', time: '18:00' })).toBeNull();
  });
});

describe('Polish calendar days', () => {
  const event = (date: string) =>
    ({ date, time: '18:00', name: date }) as EventType;

  afterEach(() => {
    vi.useRealTimers();
  });

  it('compares days in Poland, not in the machine time zone', () => {
    const day = new Date('2025-04-16T12:00:00+02:00');

    // Shortly after midnight in Poland it is still the previous day in UTC
    expect(isSamePolishDay(day, new Date('2025-04-16T00:30:00+02:00'))).toBe(
      true,
    );
    expect(isSamePolishDay(day, new Date('2025-04-17T00:30:00+02:00'))).toBe(
      false,
    );
  });

  it('drops events of the previous day right after midnight in Poland', () => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date('2025-04-16T00:30:00+02:00'));

    const upcoming = filterUpcomingEvents([
      event('15.04.2025'),
      event('16.04.2025'),
      event('16.10.2025'),
      event('17.10.2025'), // more than 6 months ahead
    ]);

    expect(upcoming.map(({ date }) => date)).toEqual([
      '16.04.2025',
      '16.10.2025',
    ]);
  });

  it('returns the week day of the event date', () => {
    expect(getEventWeekDay(event('16.04.2025'), 'en-US')).toBe('Wednesday');
    expect(getEventWeekDay(event('16.04.2025'), 'pl-PL')).toBe('środa');
  });
});
