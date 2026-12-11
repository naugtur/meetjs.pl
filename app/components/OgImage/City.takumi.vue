<script setup lang="ts">
/** og:image of the city pages: the city name on the "javascript meetups in" background. */
defineProps<{ city: string }>();
</script>

<template>
  <div
    :style="{
      position: 'relative',
      display: 'flex',
      width: '1200px',
      height: '630px',
      backgroundColor: '#2b1932',
      fontFamily: 'Montserrat',
    }"
  >
    <img
      src="/assets/og-image-city.png"
      width="1200"
      height="630"
      :style="{ position: 'absolute', top: 0, left: 0 }"
    />
    <div
      :style="{
        position: 'absolute',
        left: '250px',
        top: '327px',
        fontSize: '87px',
        fontWeight: 700,
        lineHeight: 1.2,
        color: '#ffffff',
      }"
    >
      {{ city }}
    </div>
  </div>
</template>
