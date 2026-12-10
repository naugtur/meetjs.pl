<script setup lang="ts">
const DISCORD_INVITE_LINK = 'https://discord.gg/8r9XKTeNW8';
const FALLBACK_SERVER_NAME = 'meet.js Poland';

// null when the widget API is unavailable: the invite is still rendered
const { data } = await useDiscordServer();
</script>

<template>
  <DiscordWidget
    :name="data?.name || FALLBACK_SERVER_NAME"
    :members-count="data?.member_count || 0"
    :invite-url="data?.invite_url || DISCORD_INVITE_LINK"
  />
</template>
