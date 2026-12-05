'use client';

import { useMemo, useState } from 'react';
import type { Promo } from '@/types/promo';
import type { PromoCategory } from '@/utils/promoUtils';
import { PromoListItem } from './PromoListItem';
import ServerEmptyDiscountState from './ServerEmptyDiscountState';
import {
  Ticket,
  Monitor,
  BookOpen,
  Search,
  Tag,
  X,
  SlidersHorizontal,
} from 'lucide-react';

type FilterCategory = 'all' | PromoCategory;

interface SectionConfig {
  id: string;
  category: PromoCategory;
  title: string;
  emptyTitle: string;
  emptyDescription: string;
  promos: Promo[];
}

interface DiscountsDirectoryProps {
  events: Promo[];
  software: Promo[];
  learning: Promo[];
  nowMs: number;
  labels: {
    eventsTitle: string;
    softwareTitle: string;
    learningTitle: string;
    emptyEventsTitle: string;
    emptyEventsDescription: string;
    emptySoftwareTitle: string;
    emptySoftwareDescription: string;
    emptyLearningTitle: string;
    emptyLearningDescription: string;
  };
}

function matchesSearch(promo: Promo, query: string): boolean {
  if (!query) return true;
  const haystack = [
    promo.name,
    promo.message,
    promo.description,
    promo.city,
    promo.country,
    promo.discountCode,
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();

  return haystack.includes(query);
}

export function DiscountsDirectory({
  events,
  software,
  learning,
  nowMs,
  labels,
}: DiscountsDirectoryProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<FilterCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [codesOnly, setCodesOnly] = useState(false);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const isFiltering =
    selectedCategory !== 'all' || normalizedQuery.length > 0 || codesOnly;

  const totalCount = events.length + software.length + learning.length;
  const codedCount = useMemo(
    () =>
      [...events, ...software, ...learning].filter((p) =>
        Boolean(p.discountCode),
      ).length,
    [events, software, learning],
  );

  const sections: SectionConfig[] = useMemo(
    () => [
      {
        id: 'events',
        category: 'event',
        title: labels.eventsTitle,
        emptyTitle: labels.emptyEventsTitle,
        emptyDescription: labels.emptyEventsDescription,
        promos: events,
      },
      {
        id: 'software',
        category: 'software',
        title: labels.softwareTitle,
        emptyTitle: labels.emptySoftwareTitle,
        emptyDescription: labels.emptySoftwareDescription,
        promos: software,
      },
      {
        id: 'learning',
        category: 'learning',
        title: labels.learningTitle,
        emptyTitle: labels.emptyLearningTitle,
        emptyDescription: labels.emptyLearningDescription,
        promos: learning,
      },
    ],
    [events, software, learning, labels],
  );

  const filteredSections = useMemo(() => {
    return sections
      .filter(
        (section) =>
          selectedCategory === 'all' || section.category === selectedCategory,
      )
      .map((section) => ({
        ...section,
        promos: section.promos.filter((promo) => {
          if (codesOnly && !promo.discountCode) return false;
          return matchesSearch(promo, normalizedQuery);
        }),
      }));
  }, [sections, selectedCategory, codesOnly, normalizedQuery]);

  const totalFilteredCount = filteredSections.reduce(
    (sum, s) => sum + s.promos.length,
    0,
  );

  const resetFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
    setCodesOnly(false);
  };

  return (
    <div>
      {/* Discovery Controls */}
      <div className="mb-8 rounded-xl border border-gray-200 bg-gray-50/70 p-3.5 sm:p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search conferences, tools, cities, or codes..."
              aria-label="Search discounts by name, city, or promo code"
              className="w-full rounded-lg border border-gray-200 bg-white py-2 pl-9 pr-8 text-sm text-gray-900 placeholder:text-gray-400 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-gray-400 hover:text-gray-700"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setCodesOnly((prev) => !prev)}
            aria-pressed={codesOnly}
            className={`inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border px-3.5 py-2 text-sm font-medium transition-colors ${
              codesOnly
                ? 'border-purple-600 bg-purple-600 text-white'
                : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            <Tag className="h-4 w-4" aria-hidden="true" />
            <span>Promo codes only ({codedCount})</span>
          </button>
        </div>

        {/* Category Tabs */}
        <div
          className="mt-3 flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter discounts by category"
        >
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            aria-pressed={selectedCategory === 'all'}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
              selectedCategory === 'all'
                ? 'bg-gray-900 text-white'
                : 'border border-gray-200 bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            <span>All</span>
            <span className="opacity-75">({totalCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setSelectedCategory('event')}
            aria-pressed={selectedCategory === 'event'}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
              selectedCategory === 'event'
                ? 'bg-purple-600 text-white'
                : 'border border-gray-200 bg-white text-gray-700 hover:bg-purple-50'
            }`}
          >
            <Ticket className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{labels.eventsTitle}</span>
            <span className="opacity-75">({events.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setSelectedCategory('software')}
            aria-pressed={selectedCategory === 'software'}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
              selectedCategory === 'software'
                ? 'bg-indigo-600 text-white'
                : 'border border-gray-200 bg-white text-gray-700 hover:bg-indigo-50'
            }`}
          >
            <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{labels.softwareTitle}</span>
            <span className="opacity-75">({software.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setSelectedCategory('learning')}
            aria-pressed={selectedCategory === 'learning'}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
              selectedCategory === 'learning'
                ? 'bg-green-600 text-white'
                : 'border border-gray-200 bg-white text-gray-700 hover:bg-green-50'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{labels.learningTitle}</span>
            <span className="opacity-75">({learning.length})</span>
          </button>
        </div>
      </div>

      {/* Filtered empty state */}
      {isFiltering && totalFilteredCount === 0 ? (
        <div className="mb-10 rounded-xl border border-gray-200 bg-white px-6 py-10 text-center">
          <SlidersHorizontal
            className="mx-auto mb-3 h-8 w-8 text-gray-400"
            aria-hidden="true"
          />
          <h3 className="text-base font-semibold text-gray-900">
            No matching discounts found
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            Try clearing your search or switching categories to see all{' '}
            {totalCount} active deals.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-gray-800"
          >
            Reset filters
          </button>
        </div>
      ) : (
        filteredSections.map((section) => {
          // Hide empty sections only while user is actively filtering
          if (isFiltering && section.promos.length === 0) {
            return null;
          }

          const Icon =
            section.category === 'event'
              ? Ticket
              : section.category === 'software'
                ? Monitor
                : BookOpen;

          const iconColor =
            section.category === 'event'
              ? 'text-purple-600'
              : section.category === 'software'
                ? 'text-indigo-600'
                : 'text-green-600';

          const countBadgeClasses =
            section.category === 'event'
              ? 'bg-purple-100 text-purple-700'
              : section.category === 'software'
                ? 'bg-indigo-100 text-indigo-700'
                : 'bg-green-100 text-green-700';

          return (
            <section
              key={section.id}
              id={section.id}
              className="mb-10 scroll-mt-24"
            >
              <div className="mb-5 flex items-center gap-3">
                <Icon className={`h-6 w-6 ${iconColor}`} aria-hidden="true" />
                <h2 className="text-2xl font-bold text-gray-900">
                  {section.title}
                </h2>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-sm font-semibold ${countBadgeClasses}`}
                >
                  {section.promos.length}
                </span>
              </div>

              {section.promos.length === 0 ? (
                <ServerEmptyDiscountState
                  type={
                    section.category === 'event' ? 'events' : section.category
                  }
                  title={section.emptyTitle}
                  description={section.emptyDescription}
                />
              ) : (
                <div className="flex flex-col gap-3">
                  {section.promos.map((promo) => (
                    <PromoListItem
                      key={promo.id}
                      promo={promo}
                      variant={section.category}
                      nowMs={nowMs}
                      showDescriptionPreview
                    />
                  ))}
                </div>
              )}
            </section>
          );
        })
      )}
    </div>
  );
}
