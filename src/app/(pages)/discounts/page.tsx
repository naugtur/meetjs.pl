import { eventsDiscounts } from '@/content/events-discounts';
import { softwareDiscounts } from '@/content/software-discounts';
import { learningDiscounts } from '@/content/learning-discounts';
import { Ticket, Monitor, BookOpen, BadgeCheck } from 'lucide-react';
import { PromoListSection } from '@/components/PromoListSection';
import { getTranslate } from '@/tolgee/server';
import { env } from '@/env';
import {
  buildDiscountsJsonLd,
  formatMonthYear,
  getActivePromos,
  type PromoCategory,
} from '@/utils/promoUtils';

export default async function DiscountsPage() {
  const t = await getTranslate();
  const now = new Date();
  const nowMs = now.getTime();

  const activeEventsDiscounts = getActivePromos(eventsDiscounts, now);
  const activeSoftwareDiscounts = getActivePromos(softwareDiscounts, now);
  const activeLearningDiscounts = getActivePromos(learningDiscounts, now);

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

      <section id="events" className="mb-10 scroll-mt-24">
        <div className="mb-5 flex items-center gap-3">
          <Ticket className="h-6 w-6 text-purple-600" aria-hidden="true" />
          <h2 className="text-2xl font-bold text-gray-900">
            {t('discounts.sections.events')}
          </h2>
          <span className="rounded-full bg-purple-100 px-2.5 py-0.5 text-sm font-semibold text-purple-700">
            {activeEventsDiscounts.length}
          </span>
        </div>
        <PromoListSection
          promos={activeEventsDiscounts}
          variant="event"
          nowMs={nowMs}
          emptyTitle={t('discounts.empty.events.title')}
          emptyDescription={t('discounts.empty.events.description')}
        />
      </section>

      <section id="software" className="mb-10 scroll-mt-24">
        <div className="mb-5 flex items-center gap-3">
          <Monitor className="h-6 w-6 text-indigo-600" aria-hidden="true" />
          <h2 className="text-2xl font-bold text-gray-900">
            {t('discounts.sections.software')}
          </h2>
          <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 text-sm font-semibold text-indigo-700">
            {activeSoftwareDiscounts.length}
          </span>
        </div>
        <PromoListSection
          promos={activeSoftwareDiscounts}
          variant="software"
          nowMs={nowMs}
          emptyTitle={t('discounts.empty.software.title')}
          emptyDescription={t('discounts.empty.software.description')}
        />
      </section>

      <section id="learning" className="mb-10 scroll-mt-24">
        <div className="mb-5 flex items-center gap-3">
          <BookOpen className="h-6 w-6 text-green-600" aria-hidden="true" />
          <h2 className="text-2xl font-bold text-gray-900">
            {t('discounts.sections.learning')}
          </h2>
          <span className="rounded-full bg-green-100 px-2.5 py-0.5 text-sm font-semibold text-green-700">
            {activeLearningDiscounts.length}
          </span>
        </div>
        <PromoListSection
          promos={activeLearningDiscounts}
          variant="learning"
          nowMs={nowMs}
          emptyTitle={t('discounts.empty.learning.title')}
          emptyDescription={t('discounts.empty.learning.description')}
        />
      </section>
    </div>
  );
}
