<script setup lang="ts">
import { createTextToolResult } from '~~/src/lib/webmcp';
import type { Promo } from '~~/src/types/promo';

const props = defineProps<{ promos: Promo[] }>();

const selectedCountries = ref<string[]>([]);
const now = useRenderNow();

// Filter out expired promos and sort by expiration date
const visiblePromos = computed(() =>
  props.promos
    .filter((promo) => new Date(promo.expiresAt) >= now)
    .sort(
      (a, b) =>
        new Date(a.expiresAt).getTime() - new Date(b.expiresAt).getTime(),
    ),
);

// Get available countries from active promos
const availableCountries = computed(
  () =>
    [
      ...new Set(
        visiblePromos.value.map((promo) => promo.country).filter(Boolean),
      ),
    ] as string[],
);

// Apply country filters to active promos
const filteredPromos = computed(() =>
  selectedCountries.value.length === 0
    ? visiblePromos.value
    : visiblePromos.value.filter(
        (promo) =>
          promo.country && selectedCountries.value.includes(promo.country),
      ),
);

useWebMCPTool<{ countries?: string[] }>({
  name: 'filter_event_discounts',
  title: 'Filter Event Discounts by Country',
  description:
    'Filter the visible conference and event discounts on /discounts by country names, or pass an empty array to clear filters. Returns the matching active discounts.',
  inputSchema: computed(() => ({
    type: 'object' as const,
    properties: {
      countries: {
        type: 'array' as const,
        description:
          'List of country names to filter by (e.g., ["Poland", "Germany"]). Pass an empty array to show all countries.',
        items: {
          type: 'string' as const,
          ...(availableCountries.value.length > 0
            ? { enum: availableCountries.value }
            : {}),
        },
      },
    },
    additionalProperties: false,
  })),
  annotations: {
    readOnlyHint: false,
    idempotentHint: true,
  },
  enabled: computed(() => visiblePromos.value.length > 0),
  execute: ({ countries = [] }) => {
    const requested = Array.isArray(countries)
      ? countries.map((country) => country.trim().toLowerCase())
      : [];

    const matchedCountries = availableCountries.value.filter((country) =>
      requested.includes(country.toLowerCase()),
    );

    selectedCountries.value = matchedCountries;

    const resultPromos =
      matchedCountries.length === 0
        ? visiblePromos.value
        : visiblePromos.value.filter(
            (promo) =>
              promo.country && matchedCountries.includes(promo.country),
          );

    return createTextToolResult({
      selectedCountries: matchedCountries,
      availableCountries: availableCountries.value,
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

const toggleCountry = (country: string) => {
  selectedCountries.value = selectedCountries.value.includes(country)
    ? selectedCountries.value.filter((c) => c !== country)
    : [...selectedCountries.value, country];
};

const clearCountryFilters = () => {
  selectedCountries.value = [];
};
</script>

<template>
  <EmptyDiscountState v-if="visiblePromos.length === 0" type="events" />
  <div v-else class="space-y-6">
    <PromoFilters
      :available-countries="availableCountries"
      :selected-countries="selectedCountries"
      :filtered-count="filteredPromos.length"
      :total-count="visiblePromos.length"
      @country-toggle="toggleCountry"
      @clear-filters="clearCountryFilters"
    />

    <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
      <EventPromoCard
        v-for="promo in filteredPromos"
        :key="promo.id"
        :promo="promo"
      />
    </div>
  </div>
</template>
