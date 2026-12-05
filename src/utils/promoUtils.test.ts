import { describe, it, expect } from 'vitest';
import type { Promo } from '@/types/promo';
import {
  buildDiscountsJsonLd,
  extractDiscountBadge,
  getActivePromos,
  getExpiryInfo,
  getRecentlyExpiredPromos,
  getRedemptionType,
} from './promoUtils';

const makePromo = (overrides: Partial<Promo> = {}): Promo => ({
  id: 'test-promo',
  name: 'Test Conference',
  message: '20% off with code MEETJS!',
  cta: '👉 Get 20% Off',
  ticketLink: 'https://example.com/tickets',
  expiresAt: '2026-12-31T23:59:59+01:00',
  gradient: 'bg-purple-600',
  discountCode: 'MEETJS',
  ...overrides,
});

describe('promoUtils', () => {
  const now = new Date('2026-12-05T12:00:00Z');

  it('filters active promos and sorts soonest-expiring first', () => {
    const expired = makePromo({
      id: 'expired',
      expiresAt: '2026-12-01T23:59:59Z',
    });
    const later = makePromo({
      id: 'later',
      expiresAt: '2026-12-31T23:59:59Z',
    });
    const sooner = makePromo({
      id: 'sooner',
      expiresAt: '2026-12-07T23:59:59Z',
    });

    const result = getActivePromos([expired, later, sooner], now);
    expect(result.map((p) => p.id)).toEqual(['sooner', 'later']);
  });

  it('returns recently expired promos sorted most-recently-expired first', () => {
    const oldExpired = makePromo({
      id: 'old',
      expiresAt: '2024-06-01T23:59:59Z',
    });
    const recent1 = makePromo({
      id: 'recent-1',
      expiresAt: '2026-11-20T23:59:59Z',
    });
    const recent2 = makePromo({
      id: 'recent-2',
      expiresAt: '2026-10-15T23:59:59Z',
    });
    const active = makePromo({
      id: 'active',
      expiresAt: '2026-12-20T23:59:59Z',
    });

    const result = getRecentlyExpiredPromos(
      [oldExpired, recent2, active, recent1],
      now,
      12,
    );
    expect(result.map((p) => p.id)).toEqual(['recent-1', 'recent-2']);
  });

  it('extracts discount badges accurately', () => {
    expect(extractDiscountBadge(makePromo())).toBe('20% OFF');
    expect(
      extractDiscountBadge(
        makePromo({
          cta: '🏅 Get $10 Off',
          message: '$10 off certificate packages',
        }),
      ),
    ).toBe('$10 OFF');
    expect(
      extractDiscountBadge(
        makePromo({
          cta: '👉 Get Tickets',
          message: 'Online — tickets €50 + a free ticket giveaway!',
        }),
      ),
    ).toBe('GIVEAWAY');
    expect(
      extractDiscountBadge(
        makePromo({
          cta: '🧪 Earn Free Runs',
          message: 'Earn free test runs until the switch!',
        }),
      ),
    ).toBe('FREE');
    expect(
      extractDiscountBadge(
        makePromo({
          cta: '📬 Subscribe Now',
          message: 'Stay updated with the best Next.js content every week!',
        }),
      ),
    ).toBeNull();
  });

  it('detects redemption type', () => {
    expect(getRedemptionType(makePromo({ discountCode: 'MEETJS' }))).toBe(
      'code',
    );
    expect(
      getRedemptionType(
        makePromo({
          discountCode: undefined,
          message: '60% off in Poland with regional pricing (PPP)!',
        }),
      ),
    ).toBe('ppp');
    expect(
      getRedemptionType(
        makePromo({
          discountCode: undefined,
          message: 'Earn free test runs',
          ticketLink: 'https://tester.army/sign-up?ref=abc',
        }),
      ),
    ).toBe('auto-applied');
    expect(
      getRedemptionType(
        makePromo({
          discountCode: undefined,
          message: 'Subscribe to weekly updates',
          ticketLink: 'https://nextjsweekly.com/',
        }),
      ),
    ).toBe('link');
  });

  it('calculates expiry urgency correctly', () => {
    const soon = getExpiryInfo('2026-12-07T23:59:59Z', now.getTime());
    expect(soon.isExpiringSoon).toBe(true);
    expect(soon.daysLeft).toBe(3);

    const far = getExpiryInfo('2027-01-15T23:59:59Z', now.getTime());
    expect(far.isExpiringSoon).toBe(false);
    expect(far.formattedDate).toBe('Jan 15, 2027');
  });

  it('builds valid ItemList JSON-LD schema', () => {
    const schema = buildDiscountsJsonLd(
      [{ promo: makePromo(), category: 'event' }],
      'https://meetjs.pl/',
    );

    expect(schema['@type']).toBe('ItemList');
    expect(schema.url).toBe('https://meetjs.pl/discounts');
    expect(schema.numberOfItems).toBe(1);
    expect(schema.itemListElement[0].item.discountCode).toBe('MEETJS');
    expect(schema.itemListElement[0].item.url).toBe(
      'https://meetjs.pl/discounts#test-promo',
    );
  });
});
