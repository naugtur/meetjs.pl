'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import type { Promo } from '@/types/promo';
import EmptyDiscountState from './EmptyDiscountState';
import { PromoFilters } from '@/components/PromoFilters';
import { Calendar, MapPin, ExternalLink } from 'lucide-react';
import WorkshopInfo from './WorkshopInfo';
import DiscountCodeSection from './DiscountCodeSection';
import { useWebMCPTool } from '@/hooks/useWebMCPTool';
import { createTextToolResult } from '@/lib/webmcp';

interface EventDiscountSectionProps {
  promos: Promo[];
}

const getDomain = (url: string) => {
  try {
    return new URL(url).hostname.replace('www.', '');
  } catch {
    return url;
  }
};

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

function EventPromoCard({ promo }: { promo: Promo }) {
  return (
    <div className="group relative block overflow-hidden rounded-xl border border-gray-200 bg-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-gray-700 dark:bg-gray-800">
      {/* Header with Logo/Image */}
      <div className="flex items-center gap-4 border-b border-gray-100 p-6 dark:border-gray-700">
        {promo.image ? (
          <div className="relative h-20 w-20 overflow-hidden rounded-lg bg-gray-100 ring-2 ring-gray-100 dark:ring-gray-600">
            <Image
              src={promo.image}
              alt={`${promo.name} logo`}
              fill
              className="object-contain p-1 transition-transform duration-300 group-hover:scale-105"
            />
          </div>
        ) : (
          <div className="flex h-20 w-20 items-center justify-center rounded-lg bg-gradient-to-br from-purple-500 to-pink-600 text-3xl text-white shadow-md transition-transform duration-300 group-hover:scale-105">
            {promo.icon || '🎟️'}
          </div>
        )}

        <div className="min-w-0 flex-1">
          <h3 className="truncate text-xl font-bold text-gray-900 dark:text-white">
            {promo.name}
          </h3>
          <p className="mt-1 line-clamp-2 text-sm text-gray-600 dark:text-gray-400">
            {promo.message}
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {promo.description && (
          <div className="mb-6">
            <p className="text-sm leading-relaxed text-gray-700 dark:text-gray-300">
              {promo.description}
            </p>
          </div>
        )}

        {/* Workshop Information */}
        <WorkshopInfo
          workshopDescription={promo.workshopDescription}
          workshopDiscountCode={promo.workshopDiscountCode}
          workshopLink={promo.workshopLink}
        />

        {/* Discount Code Section */}
        {promo.discountCode && (
          <DiscountCodeSection
            discountCode={promo.discountCode}
            variant="event"
          />
        )}

        {/* Details Grid */}
        <div className="mb-6 grid grid-cols-2 gap-4">
          <div className="flex items-start gap-2">
            <Calendar className="mt-0.5 h-4 w-4 flex-shrink-0 text-gray-400" />
            <div className="min-w-0">
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                Valid Until
              </p>
              <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                {formatDate(promo.expiresAt)}
              </p>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-gray-400" />
            <div className="min-w-0">
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                Location
              </p>
              <p className="truncate text-sm font-medium text-gray-900 dark:text-gray-100">
                {promo.city && promo.country
                  ? `${promo.city}, ${promo.country}`
                  : promo.country || 'Global'}
              </p>
            </div>
          </div>
        </div>

        {/* Links */}
        {promo.eventLink && (
          <div className="mb-6">
            <a
              href={promo.eventLink}
              target="_blank"
              rel="noopener"
              className="group flex cursor-pointer items-center justify-between rounded-lg border border-gray-200 p-3 transition-all duration-200 hover:border-purple-300 hover:bg-purple-50/50 dark:border-gray-600 dark:hover:border-purple-600 dark:hover:bg-purple-900/10"
              aria-label={`Visit ${promo.name} website`}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-gray-700 transition-colors duration-200 group-hover:text-purple-600 dark:text-gray-300 dark:group-hover:text-purple-400">
                  Event Website
                </p>
                <p className="truncate text-sm text-gray-500 dark:text-gray-400">
                  {getDomain(promo.eventLink)}
                </p>
              </div>
              <ExternalLink className="h-4 w-4 text-purple-600 transition-colors duration-200 group-hover:text-purple-700 dark:text-purple-400 dark:group-hover:text-purple-300" />
            </a>
          </div>
        )}
      </div>

      {/* CTA Footer */}
      <div className="border-t border-gray-100 p-6 dark:border-gray-700">
        {promo.ticketLink ? (
          <a
            href={promo.ticketLink}
            target="_blank"
            rel="noopener"
            className="block w-full rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 py-3 text-center font-semibold text-white shadow transition-all duration-200 hover:-translate-y-0.5 hover:from-purple-700 hover:to-pink-700 hover:shadow-lg active:scale-95"
            onClick={(e) => e.stopPropagation()}
          >
            {promo.cta}
          </a>
        ) : (
          <span className="block w-full rounded-lg bg-gradient-to-r from-purple-600/70 to-pink-600/70 py-3 text-center font-semibold text-white/80 opacity-60 shadow">
            {promo.cta}
          </span>
        )}
      </div>
    </div>
  );
}

export function EventDiscountSection({ promos }: EventDiscountSectionProps) {
  const [selectedCountries, setSelectedCountries] = useState<string[]>([]);

  // Filter out expired promos and sort by expiration date
  const visiblePromos = useMemo(() => {
    const now = new Date();
    return promos
      .filter((promo) => new Date(promo.expiresAt) >= now)
      .sort(
        (a, b) =>
          new Date(a.expiresAt).getTime() - new Date(b.expiresAt).getTime(),
      );
  }, [promos]);

  // Get available countries from active promos
  const availableCountries = useMemo(() => {
    return [
      ...new Set(visiblePromos.map((promo) => promo.country).filter(Boolean)),
    ] as string[];
  }, [visiblePromos]);

  // Apply country filters to active promos
  const filteredPromos = useMemo(() => {
    if (selectedCountries.length === 0) {
      return visiblePromos;
    }
    return visiblePromos.filter(
      (promo) => promo.country && selectedCountries.includes(promo.country),
    );
  }, [visiblePromos, selectedCountries]);

  useWebMCPTool<{ countries?: string[] }>({
    name: 'filter_event_discounts',
    title: 'Filter Event Discounts by Country',
    description:
      'Filter the visible conference and event discounts on /discounts by country names, or pass an empty array to clear filters. Returns the matching active discounts.',
    inputSchema: {
      type: 'object',
      properties: {
        countries: {
          type: 'array',
          description:
            'List of country names to filter by (e.g., ["Poland", "Germany"]). Pass an empty array to show all countries.',
          items: {
            type: 'string',
            ...(availableCountries.length > 0
              ? { enum: availableCountries }
              : {}),
          },
        },
      },
      additionalProperties: false,
    },
    annotations: {
      readOnlyHint: false,
      idempotentHint: true,
    },
    enabled: visiblePromos.length > 0,
    execute: ({ countries = [] }) => {
      const requested = Array.isArray(countries)
        ? countries.map((country) => country.trim().toLowerCase())
        : [];

      const matchedCountries = availableCountries.filter((country) =>
        requested.includes(country.toLowerCase()),
      );

      setSelectedCountries(matchedCountries);

      const resultPromos =
        matchedCountries.length === 0
          ? visiblePromos
          : visiblePromos.filter(
              (promo) =>
                promo.country && matchedCountries.includes(promo.country),
            );

      return createTextToolResult({
        selectedCountries: matchedCountries,
        availableCountries,
        count: resultPromos.length,
        discounts: resultPromos.map((promo) => ({
          id: promo.id,
          name: promo.name,
          message: promo.message,
          city: promo.city ?? null,
          country: promo.country ?? null,
          discountCode: promo.discountCode ?? null,
          ticketLink: promo.ticketLink,
          expiresAt: promo.expiresAt,
        })),
      });
    },
  });

  if (visiblePromos.length === 0) {
    return <EmptyDiscountState type="events" />;
  }

  const toggleCountry = (country: string) => {
    setSelectedCountries((prev) =>
      prev.includes(country)
        ? prev.filter((c) => c !== country)
        : [...prev, country],
    );
  };

  const clearCountryFilters = () => {
    setSelectedCountries([]);
  };

  return (
    <div className="space-y-6">
      <PromoFilters
        availableCountries={availableCountries}
        selectedCountries={selectedCountries}
        onCountryToggle={toggleCountry}
        onClearFilters={clearCountryFilters}
        filteredCount={filteredPromos.length}
        totalCount={visiblePromos.length}
      />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
        {filteredPromos.map((promo) => (
          <EventPromoCard key={promo.id} promo={promo} />
        ))}
      </div>
    </div>
  );
}
