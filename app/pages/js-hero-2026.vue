<script setup lang="ts">
import { useTranslate } from '@tolgee/vue';
import {
  Award,
  Camera,
  ExternalLink,
  MapPin,
  Mic,
  Trophy,
  Video,
} from 'lucide-vue-next';

const ADRIAN_CROSSWEB_URL =
  'https://crossweb.pl/profile/adrian-romanski/127753/';
const JS_POLAND_URL = 'https://js-poland.pl/';
const ADRIAN_TALK_YOUTUBE_ID = 'EVEzJzkZfzI';

const { t } = useTranslate();
const siteUrl = useSiteUrl();
const pageUrl = siteUrl('/js-hero-2026');

useSiteMeta(() => {
  const title = t.value('js_hero_2026.meta_title');
  const description = t.value('js_hero_2026.meta_description');
  const image = siteUrl('/js-hero-2026/adrian-stage.jpg');

  return {
    title,
    description,
    canonical: pageUrl,
    openGraph: {
      title,
      description,
      url: pageUrl,
      siteName: 'meet.js',
      images: [
        {
          url: image,
          width: 768,
          height: 1024,
          alt: t.value('js_hero_2026.photo_stage_alt'),
        },
      ],
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [{ url: image }],
    },
  };
});

const shareText = computed(
  () =>
    `${t.value('js_hero_2026.share_tweet_text')} ${pageUrl} #JSPoland #JSAwards2026 #JavaScriptHero #meetjs`,
);
const shareLinks = computed(() => [
  {
    href: `https://x.com/intent/tweet?text=${encodeURIComponent(shareText.value)}`,
    label: t.value('js_hero_2026.share_x'),
  },
  {
    href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(pageUrl)}`,
    label: t.value('js_hero_2026.share_linkedin'),
  },
  {
    href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(pageUrl)}`,
    label: t.value('js_hero_2026.share_facebook'),
  },
]);
const shareButtonClass = cn(
  buttonVariants({
    variant: 'outline',
    class:
      'border-yellow-300 bg-yellow-100 text-yellow-800 hover:bg-yellow-200 hover:text-yellow-900',
  }),
);
</script>

<template>
  <main class="container mx-auto max-w-4xl px-4 py-16 sm:px-6">
    <!-- Hero Header -->
    <header class="mb-12 text-center">
      <div class="mb-6 flex justify-center" aria-hidden="true">
        <span class="text-5xl">🏆</span>
      </div>
      <h1 class="mb-4 text-4xl font-bold tracking-tight sm:text-5xl">
        {{ t('js_hero_2026.title') }}
      </h1>
      <p class="mx-auto max-w-2xl text-lg text-muted-foreground">
        {{ t('js_hero_2026.subtitle_before') }}
        <span class="font-semibold text-yellow-600">{{
          t('js_hero_2026.subtitle_highlight')
        }}</span>
        {{ t('js_hero_2026.subtitle_after') }}
      </p>

      <div class="mt-5 flex justify-center">
        <UiBadge
          variant="default"
          class="flex items-center gap-1.5 border-yellow-300 bg-yellow-100 px-3 py-1 text-yellow-800 hover:bg-yellow-100"
        >
          <Trophy class="h-3.5 w-3.5" aria-hidden="true" />
          {{ t('js_hero_2026.badge') }}
        </UiBadge>
      </div>
    </header>

    <!-- Photos from JS Poland 2026 -->
    <section
      id="photos"
      aria-labelledby="photos-heading"
      class="my-12 scroll-mt-20"
    >
      <h2
        id="photos-heading"
        class="mb-8 text-center text-3xl font-bold tracking-tight text-yellow-600 sm:text-4xl"
      >
        {{ t('js_hero_2026.photos_heading') }}
      </h2>

      <div class="grid grid-cols-1 gap-8 md:grid-cols-2">
        <article
          class="flex flex-col overflow-hidden rounded-lg border bg-card text-card-foreground shadow-lg"
        >
          <AppImage
            src="/js-hero-2026/adrian-stage.jpg"
            :alt="t('js_hero_2026.photo_stage_alt')"
            :width="768"
            :height="1024"
            sizes="(min-width: 768px) 420px, 100vw"
            priority
            fetchpriority="high"
            class="aspect-[3/4] w-full object-cover"
          />
          <header class="flex items-center gap-2 px-6 pt-6">
            <Camera
              class="h-5 w-5 shrink-0 text-yellow-600"
              aria-hidden="true"
            />
            <h3 class="text-xl font-semibold leading-snug tracking-tight">
              {{ t('js_hero_2026.photo_stage_title') }}
            </h3>
          </header>
          <p class="px-6 pb-6 pt-2 text-muted-foreground">
            {{ t('js_hero_2026.photo_stage_caption') }}
          </p>
        </article>

        <article
          class="flex flex-col overflow-hidden rounded-lg border bg-card text-card-foreground shadow-lg"
        >
          <AppImage
            src="/js-hero-2026/js-awards-trophy.jpg"
            :alt="t('js_hero_2026.photo_trophy_alt')"
            :width="768"
            :height="1024"
            sizes="(min-width: 768px) 420px, 100vw"
            class="aspect-[3/4] w-full object-cover"
          />
          <header class="flex items-center gap-2 px-6 pt-6">
            <Award
              class="h-5 w-5 shrink-0 text-yellow-600"
              aria-hidden="true"
            />
            <h3 class="text-xl font-semibold leading-snug tracking-tight">
              {{ t('js_hero_2026.photo_trophy_title') }}
            </h3>
          </header>
          <p class="px-6 pb-6 pt-2 text-muted-foreground">
            {{ t('js_hero_2026.photo_trophy_caption') }}
          </p>
        </article>
      </div>
    </section>

    <!-- Story Section -->
    <section
      :aria-label="t('js_hero_2026.title')"
      class="mb-16 overflow-hidden rounded-xl bg-gradient-to-r from-yellow-500 via-amber-500 to-emerald-500 p-1 shadow-xl"
    >
      <div class="rounded-lg bg-background p-6 sm:p-8">
        <div class="prose prose-lg mx-auto max-w-3xl">
          <p class="lead mb-6 text-xl font-medium">
            {{ t('js_hero_2026.story_lead_before') }}
            <strong>{{ t('js_hero_2026.story_lead_name') }}</strong>
            {{ t('js_hero_2026.story_lead_middle') }}
            <strong class="text-yellow-600">{{
              t('js_hero_2026.subtitle_highlight')
            }}</strong>
            {{ t('js_hero_2026.story_lead_after') }}
          </p>

          <p class="mb-6">{{ t('js_hero_2026.story_p1') }}</p>
          <p class="mb-6">{{ t('js_hero_2026.story_p2') }}</p>
          <p>{{ t('js_hero_2026.story_p3') }}</p>
        </div>
      </div>
    </section>

    <!-- Highlight Cards -->
    <section
      :aria-label="t('js_hero_2026.card_award_title')"
      class="mb-16 grid grid-cols-1 gap-8 md:grid-cols-3"
    >
      <article
        class="flex flex-col rounded-lg border border-yellow-300 bg-yellow-50 text-card-foreground shadow-md"
      >
        <header class="flex items-center gap-2 p-6 pb-2">
          <Trophy class="h-5 w-5 shrink-0 text-yellow-600" aria-hidden="true" />
          <h2 class="text-xl font-semibold leading-tight tracking-tight">
            {{ t('js_hero_2026.card_award_title') }}
          </h2>
        </header>
        <div class="flex-1 p-6 pt-2">
          <p class="text-sm text-muted-foreground">
            {{ t('js_hero_2026.card_award_description') }}
          </p>
          <div class="mt-4 rounded-md border border-yellow-200 bg-white p-3">
            <p class="text-sm font-medium">
              {{ t('js_hero_2026.card_award_date') }}
            </p>
            <p class="text-xs text-muted-foreground">
              {{ t('js_hero_2026.card_award_location') }}
            </p>
          </div>
        </div>
        <footer class="flex flex-col items-start gap-2 p-6 pt-0">
          <a
            :href="JS_POLAND_URL"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1 text-sm font-medium text-green-700 hover:text-green-800 hover:underline"
          >
            {{ t('js_hero_2026.card_award_link') }}
            <ExternalLink class="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </footer>
      </article>

      <article
        class="flex flex-col rounded-lg border border-green-200 bg-card text-card-foreground shadow-md"
      >
        <header class="flex items-center gap-2 p-6 pb-2">
          <MapPin class="h-5 w-5 shrink-0 text-green-600" aria-hidden="true" />
          <h2 class="text-xl font-semibold leading-tight tracking-tight">
            {{ t('js_hero_2026.card_passport_title') }}
          </h2>
        </header>
        <div class="flex-1 p-6 pt-2">
          <p class="text-sm text-muted-foreground">
            {{ t('js_hero_2026.card_passport_description') }}
          </p>
          <div class="mt-4 rounded-md bg-muted p-3">
            <p class="text-sm font-medium">
              {{ t('js_hero_2026.card_passport_stat_cities') }}
            </p>
            <p class="mt-1 text-xs text-muted-foreground">
              {{ t('js_hero_2026.card_passport_stat_bracket') }}
            </p>
          </div>
        </div>
        <footer class="flex flex-col items-start gap-2 p-6 pt-0">
          <NuxtLink
            to="/passport/adrian-romanski"
            class="inline-flex items-center gap-1 text-sm font-medium text-green-700 hover:text-green-800 hover:underline"
          >
            {{ t('js_hero_2026.card_passport_link') }}
          </NuxtLink>
          <NuxtLink
            to="/passport"
            class="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground hover:underline"
          >
            {{ t('js_hero_2026.card_passport_hof_link') }}
          </NuxtLink>
        </footer>
      </article>

      <article
        class="flex flex-col rounded-lg border border-purple-200 bg-card text-card-foreground shadow-md"
      >
        <header class="flex items-center gap-2 p-6 pb-2">
          <Mic class="h-5 w-5 shrink-0 text-purple-600" aria-hidden="true" />
          <h2 class="text-xl font-semibold leading-tight tracking-tight">
            {{ t('js_hero_2026.card_community_title') }}
          </h2>
        </header>
        <div class="flex-1 p-6 pt-2">
          <p class="text-sm text-muted-foreground">
            {{ t('js_hero_2026.card_community_description') }}
          </p>
        </div>
        <footer class="flex flex-col items-start gap-2 p-6 pt-0">
          <a
            :href="ADRIAN_CROSSWEB_URL"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1 text-sm font-medium text-green-700 hover:text-green-800 hover:underline"
          >
            {{ t('js_hero_2026.card_community_crossweb_link') }}
            <ExternalLink class="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <NuxtLink
            to="/speakers"
            class="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground hover:underline"
          >
            {{ t('js_hero_2026.card_community_speakers_link') }}
          </NuxtLink>
        </footer>
      </article>
    </section>

    <!-- Recorded Talk at meet.js -->
    <section aria-labelledby="talk-heading" class="mb-16">
      <h2
        id="talk-heading"
        class="mb-6 text-center text-2xl font-bold tracking-tight"
      >
        {{ t('js_hero_2026.talk_heading') }}
      </h2>
      <article
        class="mx-auto max-w-2xl overflow-hidden rounded-lg border bg-card text-card-foreground shadow-lg"
      >
        <div class="aspect-video w-full">
          <iframe
            class="h-full w-full"
            :src="`https://www.youtube.com/embed/${ADRIAN_TALK_YOUTUBE_ID}`"
            :title="t('js_hero_2026.talk_title')"
            loading="lazy"
            allow="
              accelerometer;
              autoplay;
              clipboard-write;
              encrypted-media;
              gyroscope;
              picture-in-picture;
              web-share;
            "
            allowfullscreen
          ></iframe>
        </div>
        <header class="flex items-center gap-2 px-6 pt-6">
          <Video class="h-5 w-5 shrink-0 text-yellow-600" aria-hidden="true" />
          <h3 class="text-xl font-semibold leading-snug tracking-tight">
            {{ t('js_hero_2026.talk_title') }}
          </h3>
        </header>
        <p class="px-6 pb-6 pt-2 text-muted-foreground">
          {{ t('js_hero_2026.talk_description') }}
        </p>
      </article>
    </section>

    <!-- Share Section -->
    <section aria-labelledby="share-heading" class="mb-12 text-center">
      <h2 id="share-heading" class="mb-6 text-center text-2xl font-bold">
        {{ t('js_hero_2026.share_heading') }}
      </h2>
      <div class="flex flex-wrap justify-center gap-4">
        <a
          v-for="link in shareLinks"
          :key="link.href"
          :href="link.href"
          target="_blank"
          rel="noopener noreferrer"
          :class="shareButtonClass"
        >
          {{ link.label }}
        </a>
      </div>
    </section>

    <!-- Closing Note -->
    <footer class="text-center">
      <p class="text-muted-foreground">
        {{ t('js_hero_2026.closing_thanks') }}
      </p>
      <p class="mt-2 text-sm text-muted-foreground">
        {{ t('js_hero_2026.hashtags') }}
      </p>
    </footer>
  </main>
</template>
