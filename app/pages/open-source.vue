<script setup lang="ts">
import { useTranslate } from '@tolgee/vue';

const { t } = useTranslate();
const siteUrl = useSiteUrl();

useSiteMeta(() => ({
  title: t.value('open_source.meta_title'),
  description: t.value('open_source.meta_description'),
  canonical: siteUrl('/open-source'),
  openGraph: {
    title: t.value('open_source.meta_title'),
    description: t.value('open_source.meta_description'),
    url: 'https://meetjs.pl/open-source',
    siteName: 'meet.js',
    images: [DEFAULT_OG_IMAGE],
    locale: 'en_US',
    type: 'website',
  },
}));
</script>

<template>
  <main>
    <header
      class="relative flex grid h-96 items-center justify-center bg-gray-900 text-center text-white md:h-[25rem]"
    >
      <div class="z-10 mx-auto my-auto">
        <h1 class="inline-block -rotate-2 bg-blue p-2 text-6xl font-bold">
          {{ t('open_source.hero.title') }}
        </h1>
        <h2 class="mt-4 p-4 text-xl font-medium">
          {{ t('open_source.hero.subtitle') }}
        </h2>
      </div>
    </header>

    <section class="container mx-auto px-4 py-12">
      <div class="mx-auto max-w-4xl space-y-12">
        <div class="prose prose-lg dark:prose-invert max-w-none text-center">
          <h2 class="mb-4 text-3xl font-bold">
            {{ t('open_source.description.title') }}
          </h2>
          <p class="text-xl leading-relaxed">
            {{ t('open_source.description.content') }}
          </p>
        </div>

        <div class="grid gap-8 md:grid-cols-2">
          <div class="rounded-lg border bg-card p-6 shadow-sm">
            <h3 class="mb-4 text-2xl font-bold">
              {{ t('open_source.support.title') }}
            </h3>
            <p class="mb-4">{{ t('open_source.support.description') }}</p>
            <ul class="mb-6 list-inside list-disc space-y-2">
              <li>{{ t('open_source.support.ways.0') }}</li>
              <li>{{ t('open_source.support.ways.1') }}</li>
              <li>{{ t('open_source.support.ways.2') }}</li>
            </ul>

            <h4 class="mb-3 text-xl font-bold">
              {{ t('open_source.support.platforms.title') }}
            </h4>
            <div class="flex flex-wrap gap-3">
              <a
                href="https://github.com/sponsors"
                target="_blank"
                rel="noopener"
                class="inline-flex h-10 items-center justify-center rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white ring-offset-background transition-colors visited:text-white hover:bg-slate-800 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
              >
                {{ t('open_source.support.platforms.github') }}
              </a>
              <a
                href="https://opencollective.com/"
                target="_blank"
                rel="noopener"
                class="inline-flex h-10 items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium ring-offset-background transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
              >
                {{ t('open_source.support.platforms.opencollective') }}
              </a>
            </div>
          </div>

          <div class="rounded-lg border bg-card p-6 shadow-sm">
            <h3 class="mb-4 text-2xl font-bold">
              {{ t('open_source.projects.title') }}
            </h3>
            <p class="mb-4">{{ t('open_source.projects.description') }}</p>
            <div class="mt-4 space-y-3">
              <a
                href="https://e2e.com/?utm_source=meetjs&utm_medium=community_partner&utm_campaign=e2e"
                target="_blank"
                rel="noopener"
                class="block rounded-lg border bg-background p-4 transition-colors hover:bg-accent"
              >
                <div class="flex items-center justify-between gap-2">
                  <span class="font-semibold">e2e (formerly TesterArmy)</span>
                  <span
                    class="rounded-full bg-sky-100 px-2.5 py-0.5 text-xs font-medium text-sky-800 dark:bg-sky-950 dark:text-sky-200"
                  >
                    TypeScript
                  </span>
                </div>
                <p class="mt-1 text-sm text-muted-foreground">
                  {{ t('open_source.projects.e2e_description') }}
                </p>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>
