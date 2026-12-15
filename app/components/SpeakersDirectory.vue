<script setup lang="ts">
import { useTranslate } from '@tolgee/vue';
import IconArrowUpRightFromSquare from '~icons/fa6-solid/arrow-up-right-from-square';
import IconMagnifyingGlass from '~icons/fa6-solid/magnifying-glass';
import IconXmark from '~icons/fa6-solid/xmark';
import { createTextToolResult } from '~~/src/lib/webmcp';
import type { SpeakerType } from '~~/src/types/speaker';

type SortOption = 'most_talks' | 'name_asc' | 'name_desc';

const VALID_SORT_OPTIONS: readonly SortOption[] = [
  'most_talks',
  'name_asc',
  'name_desc',
];

const isSortOption = (value: unknown): value is SortOption =>
  typeof value === 'string' && VALID_SORT_OPTIONS.includes(value as SortOption);

const props = defineProps<{ speakers: SpeakerType[] }>();

// Apply content-visibility: auto only below the initial desktop fold (3 rows × 4 cols)
const ABOVE_FOLD_COUNT = 12;
const BELOW_FOLD_STYLE = {
  contentVisibility: 'auto',
  containIntrinsicSize: 'auto none auto 250px',
} as const;

const { t } = useTranslate();
const locale = useLocale();
const searchId = useId();
const sortId = useId();

const query = ref('');
const sortBy = ref<SortOption>('most_talks');
const debouncedQuery = ref('');

watch(query, (value, _previous, onCleanup) => {
  const timer = setTimeout(() => {
    debouncedQuery.value = value;
  }, 250);
  onCleanup(() => clearTimeout(timer));
});

const normalizeText = (value: string): string =>
  value
    .trim()
    .toLowerCase()
    .replace(/ł/g, 'l')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '');

const getFullName = (speaker: SpeakerType): string =>
  `${speaker.name} ${speaker.surname ?? ''}`.trim();

const filterAndSortSpeakers = (
  speakers: SpeakerType[],
  rawQuery: string,
  sort: SortOption,
  localeCode: string,
): SpeakerType[] => {
  const normalizedQuery = normalizeText(rawQuery);

  const matching = normalizedQuery
    ? speakers.filter((speaker) =>
        normalizeText(getFullName(speaker)).includes(normalizedQuery),
      )
    : speakers;

  return [...matching].sort((a, b) => {
    const byName = getFullName(a).localeCompare(getFullName(b), localeCode);
    if (sort === 'most_talks') {
      return b.events_count - a.events_count || byName;
    }
    return sort === 'name_asc' ? byName : -byName;
  });
};

const serializeSpeaker = (speaker: SpeakerType) => ({
  id: speaker.id,
  name: getFullName(speaker),
  talksCount: speaker.events_count,
  profileUrl: speaker.url,
});

const matchSpeakers = (text: string): SpeakerType[] => {
  const normalizedQuery = normalizeText(text);
  return normalizedQuery
    ? props.speakers.filter((speaker) =>
        normalizeText(getFullName(speaker)).includes(normalizedQuery),
      )
    : props.speakers;
};

const filteredSpeakers = computed(() =>
  filterAndSortSpeakers(
    props.speakers,
    query.value,
    sortBy.value,
    locale.value,
  ),
);

useWebMCPTool<{ query?: string; sort?: string; limit?: number }>({
  name: 'get_speakers',
  title: 'Query meet.js Speakers',
  description:
    'Search and sort meet.js community speakers loaded on the /speakers page by name (diacritic-insensitive) or talk count.',
  inputSchema: {
    type: 'object',
    properties: {
      query: {
        type: 'string',
        description:
          'Optional case- and diacritic-insensitive name search query.',
      },
      sort: {
        type: 'string',
        description:
          'Sort order: "most_talks" (default), "name_asc", or "name_desc".',
        enum: [...VALID_SORT_OPTIONS],
      },
      limit: {
        type: 'integer',
        description:
          'Optional maximum number of speakers to return (default 25, max 100).',
        minimum: 1,
        maximum: 100,
      },
    },
    additionalProperties: false,
  },
  annotations: {
    readOnlyHint: true,
    idempotentHint: true,
  },
  execute: ({ query: searchQuery = '', sort = 'most_talks', limit = 25 }) => {
    const resolvedSort: SortOption = isSortOption(sort) ? sort : 'most_talks';
    const maxItems = Math.min(Math.max(1, Math.trunc(limit)), 100);
    const matches = filterAndSortSpeakers(
      props.speakers,
      searchQuery,
      resolvedSort,
      locale.value,
    );

    return createTextToolResult({
      query: searchQuery,
      sort: resolvedSort,
      totalMatches: matches.length,
      totalSpeakers: props.speakers.length,
      speakers: matches.slice(0, maxItems).map(serializeSpeaker),
    });
  },
});

const handleFormSubmit = (event: Event) => {
  const form = event.currentTarget as HTMLFormElement | null;
  if (!form) return;

  const formData = new FormData(form);
  const nextQuery = String(formData.get('q') ?? '');
  const rawSort = formData.get('sort');
  const nextSort: SortOption = isSortOption(rawSort) ? rawSort : sortBy.value;

  query.value = nextQuery;
  sortBy.value = nextSort;

  const submitEvent = event as SubmitEvent;
  if (
    submitEvent.agentInvoked &&
    typeof submitEvent.respondWith === 'function'
  ) {
    const matches = filterAndSortSpeakers(
      props.speakers,
      nextQuery,
      nextSort,
      locale.value,
    );
    submitEvent.respondWith(
      Promise.resolve(
        createTextToolResult({
          query: nextQuery,
          sort: nextSort,
          totalMatches: matches.length,
          speakers: matches.slice(0, 25).map(serializeSpeaker),
        }),
      ),
    );
  }
};

const sortOptions = computed<{ value: SortOption; label: string }[]>(() => [
  { value: 'most_talks', label: t.value('speakers_page.sort_most_talks') },
  { value: 'name_asc', label: t.value('speakers_page.sort_name_asc') },
  { value: 'name_desc', label: t.value('speakers_page.sort_name_desc') },
]);

const showingCount = (shown: number) =>
  t.value('speakers_page.showing_count', {
    shown,
    total: props.speakers.length,
  });

// Debounced count for screen reader announcements so typing doesn't spam live regions
const liveAnnouncement = computed(() => {
  const sortLabel = sortOptions.value.find(
    (option) => option.value === sortBy.value,
  )?.label;
  return `${showingCount(matchSpeakers(debouncedQuery.value).length)} — ${sortLabel}`;
});
</script>

<template>
  <section class="flex w-full flex-col gap-6">
    <search>
      <form
        toolname="search_speakers"
        tooldescription="Search and sort meet.js speakers on the /speakers page by name or talk count."
        toolautosubmit=""
        class="flex w-full flex-col gap-4 rounded-xl border border-gray-200 bg-white/80 p-4 shadow-sm sm:flex-row sm:items-end dark:border-gray-700 dark:bg-gray-900/60"
        @submit.prevent="handleFormSubmit"
      >
        <div class="flex flex-1 flex-col gap-1.5">
          <label
            :for="searchId"
            class="text-sm font-medium text-gray-700 dark:text-gray-200"
          >
            {{ t('speakers_page.search_label') }}
          </label>
          <div class="relative flex items-center">
            <IconMagnifyingGlass
              aria-hidden="true"
              class="pointer-events-none absolute left-3 h-4 w-4 text-gray-400"
            />
            <input
              :id="searchId"
              v-model="query"
              name="q"
              type="search"
              :placeholder="t('speakers_page.search_placeholder')"
              toolparamdescription="Speaker name to filter by (case- and diacritic-insensitive; leave empty to show all speakers)."
              class="w-full rounded-lg border border-gray-300 bg-white py-2 pl-9 pr-9 text-sm text-gray-900 placeholder:text-gray-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100 dark:focus-visible:outline-green"
            />
            <button
              v-if="query.length > 0"
              type="button"
              :aria-label="t('speakers_page.clear_search')"
              class="absolute right-2 inline-flex min-h-7 min-w-7 items-center justify-center rounded-md text-gray-400 hover:bg-gray-100 hover:text-gray-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-purple dark:hover:bg-gray-700 dark:hover:text-gray-200"
              @click="query = ''"
            >
              <IconXmark aria-hidden="true" class="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div class="flex flex-col gap-1.5 sm:w-56">
          <label
            :for="sortId"
            class="text-sm font-medium text-gray-700 dark:text-gray-200"
          >
            {{ t('speakers_page.sort_label') }}
          </label>
          <select
            :id="sortId"
            v-model="sortBy"
            name="sort"
            toolparamdescription="Sort order for speakers: most_talks, name_asc, or name_desc."
            class="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100 dark:focus-visible:outline-green"
          >
            <option
              v-for="option in sortOptions"
              :key="option.value"
              :value="option.value"
            >
              {{ option.label }}
            </option>
          </select>
        </div>
      </form>
    </search>

    <div
      class="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400"
    >
      <p aria-hidden="true">{{ showingCount(filteredSpeakers.length) }}</p>
      <p role="status" aria-live="polite" class="sr-only">
        {{ liveAnnouncement }}
      </p>
    </div>

    <ul
      v-if="filteredSpeakers.length > 0"
      role="list"
      class="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
    >
      <li
        v-for="(speaker, index) in filteredSpeakers"
        :key="speaker.id"
        :style="index >= ABOVE_FOLD_COUNT ? BELOW_FOLD_STYLE : undefined"
        class="flex flex-col items-center rounded-lg border border-gray-200 bg-white p-6 shadow-md dark:border-gray-700 dark:bg-gray-900"
      >
        <div
          class="mb-4 h-24 w-24 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800"
        >
          <AppImage
            v-if="speaker.image"
            :src="speaker.image"
            :alt="getFullName(speaker)"
            :width="96"
            :height="96"
            class="h-full w-full object-cover"
          />
          <div
            v-else
            aria-hidden="true"
            class="flex h-full w-full items-center justify-center text-2xl font-bold text-gray-400"
          >
            {{ speaker.name.charAt(0) }}{{ speaker.surname?.charAt(0) }}
          </div>
        </div>
        <div class="text-center">
          <h2 class="text-lg font-semibold text-gray-900 dark:text-gray-100">
            {{ getFullName(speaker) }}
          </h2>
          <p class="mt-1 text-sm text-purple dark:text-green">
            {{ speaker.events_count }}x 🎤
          </p>
          <a
            :href="speaker.url"
            target="_blank"
            rel="noopener"
            class="mt-2 inline-flex items-center gap-1 text-xs text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
          >
            {{ t('speakers_page.view_profile')
            }}<span class="sr-only"> — {{ getFullName(speaker) }}</span>
            <IconArrowUpRightFromSquare aria-hidden="true" class="h-3 w-3" />
          </a>
        </div>
      </li>
    </ul>
    <p v-else class="py-12 text-center text-gray-500 dark:text-gray-400">
      {{ t('speakers_page.no_matches', { query: query.trim() }) }}
    </p>
  </section>
</template>
