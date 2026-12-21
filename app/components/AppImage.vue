<script setup lang="ts">
import type { HTMLAttributes, StyleValue } from 'vue';

/**
 * Lightweight <img> wrapper preserving the next/image-compatible prop API
 * (`fill`, `priority` preload, lazy loading, async decoding) without routing
 * through runtime image optimization (Vercel / IPX).
 */
const props = defineProps<{
  src: string;
  alt: string;
  width?: number | string;
  height?: number | string;
  fill?: boolean;
  sizes?: string;
  priority?: boolean;
  quality?: number;
  unoptimized?: boolean;
  class?: HTMLAttributes['class'];
  style?: StyleValue;
}>();

const FILL_STYLE = {
  position: 'absolute',
  height: '100%',
  width: '100%',
  left: 0,
  top: 0,
  right: 0,
  bottom: 0,
} as const;

const imageStyle = computed<StyleValue>(() => [
  props.fill ? FILL_STYLE : {},
  { color: 'transparent' },
  props.style ?? {},
]);

if (props.priority) {
  useHead(() => ({
    link: [{ rel: 'preload', as: 'image', href: props.src }],
  }));
}
</script>

<template>
  <img
    :alt="alt"
    :loading="priority ? undefined : 'lazy'"
    :width="fill ? undefined : width"
    :height="fill ? undefined : height"
    decoding="async"
    :class="props.class"
    :style="imageStyle"
    :sizes="sizes"
    :src="src"
  />
</template>
