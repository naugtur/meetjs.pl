<script setup lang="ts">
/** og:image of /discounts with the number of active deals. */
const props = defineProps<{ activeDeals: number }>();

const GREEN = '#bcd25f';
const BLUE = '#239eab';
const PURPLE = '#2b1932';

const dealsLabel = computed(
  () =>
    `${props.activeDeals} ${props.activeDeals === 1 ? 'deal' : 'deals'} live now`,
);
</script>

<template>
  <div
    :style="{
      position: 'relative',
      display: 'flex',
      width: '1200px',
      height: '630px',
      overflow: 'hidden',
      backgroundColor: PURPLE,
      backgroundImage:
        'radial-gradient(circle at 85% 15%, rgba(35, 158, 171, 0.4), transparent 50%), radial-gradient(circle at 5% 95%, rgba(188, 210, 95, 0.3), transparent 45%)',
      fontFamily: 'Montserrat',
      color: '#ffffff',
    }"
  >
    <!-- Decorative percent signs -->
    <div
      v-for="position in [
        { top: '-40px', right: '340px', fontSize: '220px' },
        { bottom: '-60px', left: '420px', fontSize: '280px' },
      ]"
      :key="position.fontSize"
      :style="{
        position: 'absolute',
        fontWeight: 700,
        color: 'rgba(255, 255, 255, 0.04)',
        ...position,
      }"
    >
      %
    </div>

    <!-- Left column -->
    <div
      :style="{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxSizing: 'border-box',
        padding: '64px 0 64px 72px',
        width: '720px',
        height: '630px',
      }"
    >
      <div :style="{ display: 'flex' }">
        <img src="/logo.svg" width="240" height="67" />
      </div>

      <div
        :style="{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
        }"
      >
        <div :style="{ fontSize: '84px', fontWeight: 700, lineHeight: 1.05 }">
          Exclusive
        </div>
        <div
          :style="{
            fontSize: '84px',
            fontWeight: 700,
            lineHeight: 1.05,
            backgroundImage: `linear-gradient(90deg, ${GREEN}, ${BLUE})`,
            backgroundClip: 'text',
            color: 'transparent',
          }"
        >
          Discounts
        </div>
        <div
          :style="{
            fontSize: '28px',
            color: 'rgba(255, 255, 255, 0.75)',
            marginTop: '24px',
            lineHeight: 1.4,
          }"
        >
          Conference tickets, dev tools &amp; learning platforms — free perks
          for the Polish JavaScript community.
        </div>
      </div>

      <div :style="{ display: 'flex', alignItems: 'center' }">
        <div
          v-if="activeDeals > 0"
          :style="{
            display: 'flex',
            alignItems: 'center',
            border: '2px solid rgba(188, 210, 95, 0.6)',
            borderRadius: '999px',
            padding: '10px 24px',
            fontSize: '26px',
            color: GREEN,
            marginRight: '28px',
          }"
        >
          <!-- Lucide "ticket" icon -->
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#bcd25f"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            :style="{ marginRight: '12px' }"
          >
            <path
              d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"
            />
            <path d="M13 5v2" />
            <path d="M13 17v2" />
            <path d="M13 11v2" />
          </svg>
          <div>{{ dealsLabel }}</div>
        </div>
        <div :style="{ fontSize: '26px', color: 'rgba(255, 255, 255, 0.5)' }">
          meetjs.pl/discounts
        </div>
      </div>
    </div>

    <!-- Right column: ticket -->
    <div
      :style="{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '480px',
        height: '630px',
      }"
    >
      <div
        :style="{
          display: 'flex',
          transform: 'rotate(6deg)',
          backgroundImage: `linear-gradient(135deg, ${GREEN}, ${BLUE})`,
          borderRadius: '28px',
          padding: '4px',
          boxShadow: '0 30px 60px rgba(0, 0, 0, 0.5)',
        }"
      >
        <div
          :style="{
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            backgroundColor: '#241329',
            borderRadius: '24px',
            width: '340px',
          }"
        >
          <!-- Ticket top -->
          <div
            :style="{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              padding: '36px 32px 28px',
            }"
          >
            <div
              :style="{
                fontSize: '20px',
                letterSpacing: '6px',
                color: 'rgba(255, 255, 255, 0.6)',
                whiteSpace: 'nowrap',
              }"
            >
              COMMUNITY PERK
            </div>
            <div
              :style="{
                fontSize: '150px',
                fontWeight: 700,
                lineHeight: 1,
                marginTop: '12px',
                backgroundImage: `linear-gradient(180deg, ${GREEN}, ${BLUE})`,
                backgroundClip: 'text',
                color: 'transparent',
              }"
            >
              %
            </div>
          </div>

          <!-- Perforation -->
          <div
            :style="{
              height: 0,
              borderTop: '3px dashed rgba(255, 255, 255, 0.25)',
            }"
          />
          <div
            v-for="side in ['left', 'right']"
            :key="side"
            :style="{
              position: 'absolute',
              [side]: '-18px',
              top: '238px',
              width: '32px',
              height: '32px',
              borderRadius: '999px',
              backgroundColor: PURPLE,
            }"
          />

          <!-- Ticket bottom -->
          <div
            :style="{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '28px 32px 36px',
            }"
          >
            <div
              :style="{
                display: 'flex',
                backgroundColor: 'rgba(255, 255, 255, 0.08)',
                border: '2px solid rgba(255, 255, 255, 0.2)',
                borderRadius: '12px',
                padding: '12px 24px',
                fontSize: '26px',
                fontWeight: 700,
                letterSpacing: '3px',
                whiteSpace: 'nowrap',
              }"
            >
              CODE: MEETJS
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
