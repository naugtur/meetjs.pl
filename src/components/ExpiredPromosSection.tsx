import type { Promo } from '@/types/promo';
import { formatMonthYear } from '@/utils/promoUtils';
import { History, ChevronDown, MapPin } from 'lucide-react';

interface ExpiredPromosSectionProps {
  promos: Promo[];
}

export function ExpiredPromosSection({ promos }: ExpiredPromosSectionProps) {
  if (promos.length === 0) {
    return null;
  }

  return (
    <section
      id="past-deals"
      aria-labelledby="past-deals-heading"
      className="mt-12 border-t border-gray-200 pt-8"
    >
      <details className="group rounded-xl border border-gray-200 bg-gray-50/60">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3.5 text-left sm:px-5">
          <div className="flex items-center gap-2.5">
            <History className="h-5 w-5 text-gray-500" aria-hidden="true" />
            <div>
              <h2
                id="past-deals-heading"
                className="text-base font-semibold text-gray-800"
              >
                Recently Expired Partner Deals ({promos.length})
              </h2>
              <p className="text-xs text-gray-500">
                Past conference, tool, and course discounts from our community
                partners — many return for next year&apos;s edition.
              </p>
            </div>
          </div>
          <ChevronDown
            className="h-5 w-5 flex-shrink-0 text-gray-400 transition-transform duration-200 group-open:rotate-180"
            aria-hidden="true"
          />
        </summary>

        <ul className="divide-y divide-gray-200/80 border-t border-gray-200 px-4 sm:px-5">
          {promos.map((promo) => (
            <li
              key={promo.id}
              className="flex flex-col gap-1 py-3 opacity-80 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-medium text-gray-700">
                    {promo.name}
                  </span>
                  {promo.city && (
                    <span className="inline-flex items-center gap-0.5 text-xs text-gray-500">
                      <MapPin className="h-3 w-3" aria-hidden="true" />
                      {promo.city}
                    </span>
                  )}
                </div>
                <p className="text-xs text-gray-500">{promo.message}</p>
              </div>

              <span className="inline-flex w-fit flex-shrink-0 items-center rounded-full bg-gray-200/80 px-2.5 py-0.5 text-xs font-medium text-gray-600">
                Expired · {formatMonthYear(new Date(promo.expiresAt))}
              </span>
            </li>
          ))}
        </ul>
      </details>
    </section>
  );
}
