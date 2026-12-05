import type { Promo } from '@/types/promo';

export type PromoCategory = 'event' | 'software' | 'learning';

export type RedemptionType = 'code' | 'auto-applied' | 'ppp' | 'link';

export interface ExpiryInfo {
  formattedDate: string;
  daysLeft: number;
  isExpiringSoon: boolean;
  isExpired: boolean;
}

const MS_PER_DAY = 1000 * 60 * 60 * 24;

export function getActivePromos(
  promos: Promo[],
  now: Date = new Date(),
): Promo[] {
  const nowTime = now.getTime();
  return promos
    .filter((promo) => new Date(promo.expiresAt).getTime() >= nowTime)
    .sort(
      (a, b) =>
        new Date(a.expiresAt).getTime() - new Date(b.expiresAt).getTime(),
    );
}

export function getRecentlyExpiredPromos(
  promos: Promo[],
  now: Date = new Date(),
  monthsBack = 12,
): Promo[] {
  const nowTime = now.getTime();
  const cutoff = new Date(now);
  cutoff.setMonth(cutoff.getMonth() - monthsBack);
  const cutoffTime = cutoff.getTime();

  return promos
    .filter((promo) => {
      const expires = new Date(promo.expiresAt).getTime();
      return expires < nowTime && expires >= cutoffTime;
    })
    .sort(
      (a, b) =>
        new Date(b.expiresAt).getTime() - new Date(a.expiresAt).getTime(),
    );
}

export function extractDiscountBadge(promo: Promo): string | null {
  const combined = `${promo.cta} ${promo.message}`;

  const percentMatch = combined.match(/(\d{1,2})\s*%/);
  if (percentMatch) {
    return `${percentMatch[1]}% OFF`;
  }

  const currencyOffMatch = combined.match(
    /([$€£]\s*\d+|\d+\s*(?:PLN|zł))\s*(?:off|zniżki)/i,
  );
  if (currencyOffMatch) {
    return `${currencyOffMatch[1].replace(/\s+/g, '')} OFF`;
  }

  if (/\bgiveaway\b/i.test(combined)) {
    return 'GIVEAWAY';
  }

  if (/\bfree\b|\bdarmow/i.test(combined)) {
    return 'FREE';
  }

  return null;
}

export function getRedemptionType(promo: Promo): RedemptionType {
  if (promo.discountCode) {
    return 'code';
  }

  const text = `${promo.message} ${promo.description ?? ''}`;
  if (/\bppp\b|regional pricing/i.test(text)) {
    return 'ppp';
  }

  if (
    /[?&](discount|discount_code|coupon|promo|ref|voucher)=|\/discount\//i.test(
      promo.ticketLink,
    )
  ) {
    return 'auto-applied';
  }

  return 'link';
}

export function getExpiryInfo(expiresAt: string, nowMs: number): ExpiryInfo {
  const expiresDate = new Date(expiresAt);
  const diffMs = expiresDate.getTime() - nowMs;
  const daysLeft = Math.ceil(diffMs / MS_PER_DAY);

  const formattedDate = expiresDate.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });

  return {
    formattedDate,
    daysLeft,
    isExpiringSoon: daysLeft >= 0 && daysLeft <= 7,
    isExpired: diffMs < 0,
  };
}

export function formatMonthYear(date: Date): string {
  return date.toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export function buildDiscountsJsonLd(
  promos: Array<{ promo: Promo; category: PromoCategory }>,
  siteUrl: string,
) {
  const pageUrl = `${siteUrl.replace(/\/$/, '')}/discounts`;

  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'meet.js Community Discounts & Promo Codes',
    description:
      'Verified discount codes and exclusive perks for JavaScript conferences, developer tools, and courses from meet.js partners.',
    url: pageUrl,
    numberOfItems: promos.length,
    itemListElement: promos.map(({ promo, category }, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Offer',
        name: promo.name,
        description: promo.description || promo.message,
        url: `${pageUrl}#${promo.id}`,
        category,
        availability: 'https://schema.org/InStock',
        validThrough: promo.expiresAt,
        seller: {
          '@type': 'Organization',
          name: promo.name,
          ...(promo.eventLink ? { url: promo.eventLink } : {}),
        },
        ...(promo.discountCode ? { discountCode: promo.discountCode } : {}),
      },
    })),
  };
}
