<script setup lang="ts">
import { useTranslate } from '@tolgee/vue';

const { t } = useTranslate();

useSiteMeta(() => ({
  title: t.value('speakers_page.meta_title'),
  description: t.value('speakers_page.meta_description'),
}));

const { data: speakers } = await useSpeakers();
</script>

<template>
  <main
    class="mx-auto flex min-h-screen max-w-7xl flex-col items-center gap-6 p-5 px-5 sm:px-6 lg:px-8"
  >
    <section class="flex w-full flex-col items-center justify-center gap-6">
      <h1 class="py-4 text-4xl font-bold">
        {{ t('speakers_page.page_title') }}
      </h1>
      <p class="text-center text-lg text-gray-600">
        {{ t('speakers_page.subtitle') }}
      </p>
    </section>

    <SpeakersDirectory v-if="speakers.length > 0" :speakers="speakers" />
    <p v-else class="text-gray-500">{{ t('speakers_page.no_speakers') }}</p>

    <p class="pb-8 text-sm text-gray-400">
      {{ t('speakers_page.powered_by') }}
      <a
        href="https://crossweb.pl"
        target="_blank"
        rel="noopener"
        class="underline hover:text-gray-600"
        >Crossweb</a
      >
    </p>
  </main>
</template>
