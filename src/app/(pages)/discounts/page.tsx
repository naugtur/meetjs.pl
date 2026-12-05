import { eventsDiscounts } from '@/content/events-discounts';
import { softwareDiscounts } from '@/content/software-discounts';
import { learningDiscounts } from '@/content/learning-discounts';
import { BadgeCheck, Mail } from 'lucide-react';
import { DiscountsDirectory } from '@/components/DiscountsDirectory';
import { ExpiredPromosSection } from '@/components/ExpiredPromosSection';
import { getTranslate } from '@/tolgee/server';
import { env } from '@/env';
import {
  buildDiscountsJsonLd,
  formatMonthYear,
  getActivePromos,
  getRecentlyExpiredPromos,
  type PromoCategory,
} from '@/utils/promoUtils';

export default async function DiscountsPage() {
  const t = await getTranslate();
  const now = new Date();
  const nowMs = now.getTime();

  const activeEventsDiscounts = getActivePromos(eventsDiscounts, now);
  const activeSoftwareDiscounts = getActivePromos(softwareDiscounts, now);
  const activeLearningDiscounts = getActivePromos(learningDiscounts, now);

  const recentlyExpired = getRecentlyExpiredPromos(
    [...eventsDiscounts, ...softwareDiscounts, ...learningDiscounts],
    now,
    12,
  );

  const totalActive =
    activeEventsDiscounts.length +
    activeSoftwareDiscounts.length +
    activeLearningDiscounts.length;

  const allActiveForSchema = [
    ...activeEventsDiscounts.map((promo) => ({
      promo,
      category: 'event' as PromoCategory,
    })),
    ...activeSoftwareDiscounts.map((promo) => ({
      promo,
      category: 'software' as PromoCategory,
    })),
    ...activeLearningDiscounts.map((promo) => ({
      promo,
      category: 'learning' as PromoCategory,
    })),
  ];

  const jsonLd = buildDiscountsJsonLd(allActiveForSchema, env.SITE_URL);

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8 sm:py-12 lg:py-16">
      <script
        id="discounts-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="mb-8 text-center sm:mb-10">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-medium text-emerald-800">
          <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
          <span>
            {totalActive} active {totalActive === 1 ? 'deal' : 'deals'} ·
            Verified {formatMonthYear(now)}
          </span>
        </div>

        <h1 className="mb-3 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
          {t('discounts.page_title')}
        </h1>
        <p className="mx-auto max-w-2xl text-base text-muted-foreground sm:text-lg">
          {t('discounts.subtitle')}
        </p>
      </div>

      <DiscountsDirectory
        events={activeEventsDiscounts}
        software={activeSoftwareDiscounts}
        learning={activeLearningDiscounts}
        nowMs={nowMs}
        labels={{
          eventsTitle: t('discounts.sections.events'),
          softwareTitle: t('discounts.sections.software'),
          learningTitle: t('discounts.sections.learning'),
          emptyEventsTitle: t('discounts.empty.events.title'),
          emptyEventsDescription: t('discounts.empty.events.description'),
          emptySoftwareTitle: t('discounts.empty.software.title'),
          emptySoftwareDescription: t('discounts.empty.software.description'),
          emptyLearningTitle: t('discounts.empty.learning.title'),
          emptyLearningDescription: t('discounts.empty.learning.description'),
        }}
      />

      <ExpiredPromosSection promos={recentlyExpired} />

      {/* Partner inbound CTA */}
      <aside className="mt-10 rounded-xl border border-purple-200/80 bg-gradient-to-r from-purple-50 via-white to-teal-50 p-6 text-center sm:flex sm:items-center sm:justify-between sm:text-left">
        <div>
          <h2 className="text-base font-bold text-gray-900">
            Have a discount for the meet.js community?
          </h2>
          <p className="mt-1 text-sm text-gray-600">
            Share conference tickets, developer tools, or course codes with
            thousands of JavaScript developers in Poland.
          </p>
        </div>
        <a
          href="mailto:contact@meetjs.pl?subject=Partner%20discount%20for%20meet.js"
          className="mt-4 inline-flex flex-shrink-0 items-center justify-center gap-2 rounded-lg bg-[#2b1932] px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 sm:ml-6 sm:mt-0"
        >
          <Mail className="h-4 w-4" aria-hidden="true" />
          <span>Submit a partner deal</span>
        </a>
      </aside>
    </div>
  );
}
