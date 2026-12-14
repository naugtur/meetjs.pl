<script setup lang="ts">
import { useTranslate } from '@tolgee/vue';

const { t } = useTranslate();
</script>

<template>
  <NuxtLink
    to="/js-hero-2026"
    class="group relative inline-flex h-[85px] items-center gap-3.5 rounded-2xl border border-yellow-400/60 bg-gradient-to-br from-[#2b1932]/90 via-gray-900/90 to-black/90 px-4 pr-5 text-left shadow-[0_0_24px_rgba(234,179,8,0.28)] backdrop-blur-md transition-[border-color,box-shadow,transform] duration-300 hover:border-yellow-300 hover:shadow-[0_0_32px_rgba(234,179,8,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900 motion-safe:hover:scale-105"
  >
    <!-- Clipped metallic sheen overlay inside the badge card (separate from focus ring) -->
    <span
      aria-hidden="true"
      class="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl"
    >
      <span
        class="trophy-sheen-layer absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-yellow-200/30 to-transparent"
      />
      <span
        class="trophy-sheen-hover absolute inset-y-0 left-0 w-1/2 -translate-x-[160%] skew-x-[-22deg] bg-gradient-to-r from-transparent via-white/35 to-transparent opacity-0"
      />
    </span>

    <!-- Cutout JS Awards 2026 trophy with warm golden aura and silhouette-masked gleam -->
    <span
      class="relative -my-3 flex h-[96px] w-[54px] shrink-0 items-center justify-center"
    >
      <span
        aria-hidden="true"
        class="pointer-events-none absolute inset-1 rounded-full bg-yellow-400/35 blur-md transition-opacity duration-300 group-hover:opacity-100"
      />
      <AppImage
        src="/js-hero-2026/trophy-icon.png"
        :alt="t('js_hero_2026.badge_trophy_alt')"
        :width="180"
        :height="320"
        sizes="54px"
        class="relative h-[96px] w-[54px] object-contain drop-shadow-[0_4px_12px_rgba(234,179,8,0.55)] transition-transform duration-300 motion-safe:group-hover:-rotate-2 motion-safe:group-hover:scale-105"
      />
      <span
        aria-hidden="true"
        class="trophy-mask pointer-events-none absolute inset-0 overflow-hidden"
      >
        <span
          class="trophy-sheen-layer absolute inset-y-0 left-0 w-2/3 bg-gradient-to-r from-transparent via-white/75 to-transparent"
        />
        <span
          class="trophy-sheen-hover absolute inset-y-0 left-0 w-2/3 -translate-x-[160%] skew-x-[-22deg] bg-gradient-to-r from-transparent via-white/85 to-transparent opacity-0"
        />
      </span>
    </span>

    <!-- Award label -->
    <span class="relative z-10 flex flex-col">
      <span
        class="text-[11px] font-bold uppercase tracking-wider text-yellow-300"
      >
        {{ t('js_hero_2026.badge_eyebrow') }}
      </span>
      <span class="text-lg font-extrabold leading-tight text-white">
        {{ t('js_hero_2026.badge_title') }}
      </span>
      <span class="text-xs font-medium text-yellow-100/90">
        {{ t('js_hero_2026.badge_recipient') }}
      </span>
    </span>
  </NuxtLink>
</template>

<style scoped>
.trophy-mask {
  -webkit-mask: url('/js-hero-2026/trophy-icon.png') center / contain no-repeat;
  mask: url('/js-hero-2026/trophy-icon.png') center / contain no-repeat;
}
</style>
