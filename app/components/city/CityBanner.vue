<script setup lang="ts">
import type { CoverCredit } from '~~/src/content/cityPages';

defineProps<{ city: string; background: string; credit?: CoverCredit }>();
</script>

<template>
  <section
    class="relative flex flex-col items-center justify-center bg-cover bg-center p-28"
    :style="{ backgroundImage: `url(${background})` }"
  >
    <h1 class="text-6xl font-bold text-white drop-shadow-lg">{{ city }}</h1>
    <p
      v-if="credit"
      class="absolute bottom-1 right-2 text-[10px] text-white/80 drop-shadow"
    >
      Photo:
      <a
        :href="credit.sourceUrl"
        target="_blank"
        rel="noopener"
        class="hover:underline"
        >{{ credit.author }}</a
      >,
      <a
        :href="credit.licenseUrl"
        target="_blank"
        rel="noopener license"
        class="hover:underline"
        >{{ credit.license }}</a
      ><template v-if="credit.changes">, {{ credit.changes }}</template>
    </p>
  </section>
</template>
