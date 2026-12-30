<script setup lang="ts">
import { useTranslate } from '@tolgee/vue';
import { Calendar, CalendarPlus, Check, Code2, Copy } from 'lucide-vue-next';
import { computed, onBeforeUnmount, onMounted, ref, useId } from 'vue';

const props = defineProps<{
  city?: string | null;
  siteUrl?: string;
}>();

type CopyState = 'idle' | 'copied' | 'failed';

const { t } = useTranslate();
const configSiteUrl = useRuntimeConfig().public.siteUrl;
const urlInputId = useId();
const buttonRef = ref<HTMLButtonElement | null>(null);
const copyState = ref<CopyState>('idle');
const statusMessage = ref('');

let timer: ReturnType<typeof setTimeout> | null = null;
let lastAnnouncement = '';
let cleanupListener: (() => void) | null = null;

const query = computed(() =>
  props.city ? `?city=${encodeURIComponent(props.city)}` : '',
);
const icsPath = computed(() => `/api/events.ics${query.value}`);
const jsonPath = computed(() => `/api/events${query.value}`);

const baseOrigin = computed(() => {
  const configured = (props.siteUrl ?? configSiteUrl)?.replace(/\/$/, '');
  if (configured) return configured;
  if (import.meta.client && typeof window !== 'undefined') {
    return window.location.origin;
  }
  return 'https://meetjs.pl';
});

const subscribeUrl = computed(() => `${baseOrigin.value}${icsPath.value}`);
const webcalUrl = computed(() =>
  subscribeUrl.value.replace(/^https?:\/\//, 'webcal://'),
);
const googleCalendarUrl = computed(
  () =>
    `https://calendar.google.com/calendar/r?cid=${encodeURIComponent(webcalUrl.value)}`,
);

const subscribeLabel = computed(() =>
  props.city
    ? t.value('events_page.feeds.subscribe_city_calendar', { city: props.city })
    : t.value('events_page.feeds.subscribe_calendar'),
);

const announce = (ok: boolean) => {
  if (timer) clearTimeout(timer);
  copyState.value = ok ? 'copied' : 'failed';

  let message = ok
    ? t.value('events_page.feeds.copied')
    : t.value('events_page.feeds.copy_failed');
  // VoiceOver skips identical consecutive status updates; append NBSP so repeat clicks announce
  if (message === lastAnnouncement) {
    message += '\u00A0';
  }
  lastAnnouncement = message;
  statusMessage.value = message;

  timer = setTimeout(() => {
    copyState.value = 'idle';
    statusMessage.value = '';
  }, 2_000);
};

const runCopy = async (target: HTMLElement | null) => {
  const text =
    target instanceof HTMLInputElement
      ? target.value
      : target?.textContent?.trim();
  if (!text) return;

  try {
    await navigator.clipboard.writeText(text);
    announce(true);
  } catch {
    announce(false);
  }
};

onMounted(() => {
  const button = buttonRef.value;
  if (!button) return;

  // Register either native Invoker Commands or click fallback — never both
  if ('CommandEvent' in window) {
    const onCommand = (event: Event) => {
      const cmdEvent = event as Event & {
        command?: string;
        source?: EventTarget | null;
      };
      if (cmdEvent.source === button && cmdEvent.command === '--copy') {
        void runCopy(event.target as HTMLElement | null);
      }
    };
    document.addEventListener('command', onCommand, true);
    cleanupListener = () =>
      document.removeEventListener('command', onCommand, true);
    return;
  }

  const onClick = (event: MouseEvent) => {
    if (event.defaultPrevented) return;
    const targetId = button.getAttribute('commandfor');
    const target = targetId ? document.getElementById(targetId) : null;
    void runCopy(target);
  };
  button.addEventListener('click', onClick);
  cleanupListener = () => button.removeEventListener('click', onClick);
});

onBeforeUnmount(() => {
  cleanupListener?.();
  if (timer) clearTimeout(timer);
});
</script>

<template>
  <div class="flex flex-wrap items-center justify-center gap-2 text-sm">
    <a
      :href="webcalUrl"
      class="inline-flex min-h-9 items-center gap-1.5 rounded-lg bg-purple px-3.5 py-1.5 font-medium text-white transition-colors hover:bg-purple/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple"
    >
      <CalendarPlus aria-hidden="true" class="h-4 w-4 shrink-0" />
      <span>{{ subscribeLabel }}</span>
    </a>

    <a
      :href="googleCalendarUrl"
      target="_blank"
      rel="noopener"
      class="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-gray-300 bg-white px-3 py-1.5 font-medium text-gray-800 transition-colors hover:border-purple hover:bg-gray-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple"
    >
      <Calendar aria-hidden="true" class="h-4 w-4 shrink-0" />
      <span>{{ t('events_page.feeds.google_calendar') }}</span>
    </a>

    <span class="relative inline-flex items-center gap-1.5">
      <button
        ref="buttonRef"
        type="button"
        command="--copy"
        :commandfor="urlInputId"
        :data-copied="copyState === 'copied' ? '' : undefined"
        :data-failed="copyState === 'failed' ? '' : undefined"
        class="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-gray-300 bg-white px-3 py-1.5 font-medium text-gray-800 transition-colors hover:border-purple hover:bg-gray-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple"
      >
        <Check
          v-if="copyState === 'copied'"
          aria-hidden="true"
          class="h-4 w-4 shrink-0 text-emerald-700"
        />
        <Copy v-else aria-hidden="true" class="h-4 w-4 shrink-0" />
        <span>{{ t('events_page.feeds.copy_subscribe_url') }}</span>
      </button>

      <span
        role="status"
        aria-live="polite"
        :class="[
          'pointer-events-none rounded-md px-2 py-1 text-xs font-medium transition-opacity duration-150',
          statusMessage
            ? copyState === 'failed'
              ? 'bg-red-100 text-red-800 opacity-100'
              : 'bg-green/40 text-purple opacity-100'
            : 'sr-only opacity-0',
        ]"
      >
        {{ statusMessage }}
      </span>
    </span>

    <input
      :id="urlInputId"
      type="text"
      readonly
      :value="subscribeUrl"
      tabindex="-1"
      aria-hidden="true"
      class="sr-only"
    />

    <a
      :href="jsonPath"
      target="_blank"
      rel="noopener"
      class="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-gray-300 bg-white px-3 py-1.5 font-medium text-gray-800 transition-colors hover:border-purple hover:bg-gray-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple"
    >
      <Code2 aria-hidden="true" class="h-4 w-4 shrink-0" />
      <span>{{ t('events_page.feeds.json_api') }}</span>
    </a>
  </div>
</template>
