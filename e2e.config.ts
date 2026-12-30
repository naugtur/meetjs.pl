import type { E2EConfig } from 'e2e';
import { web } from '@e2e-dev/web';

// e2e reads CI the same way: unset, '', '0', and 'false' mean a local run.
const ci = !['', '0', 'false'].includes(
  process.env.CI?.trim().toLowerCase() ?? '',
);

// Variables consumed by Nuxt / server/utils/env.ts (e2e strips host env by default).
const inheritEnv = [
  'EVENTS_API_URL',
  'SITE_URL',
  'DISCORD_SERVER_ID',
  'SPEAKERS_API_URL',
  'SPEAKERS_API_TOKEN',
  'NUXT_*',
];

export default {
  targets: [
    {
      engine: web(),
      app: {
        url: 'http://localhost:3000',
        // Nuxt: `pnpm dev` locally (reuses an existing server on port 3000).
        // In CI serves the production build: run `pnpm build` before `pnpm test:e2e`.
        command: ci
          ? {
              executable: 'pnpm',
              args: ['run', 'start'],
              env: { NUXT_TELEMETRY_DISABLED: '1' },
              inheritEnv,
            }
          : {
              executable: 'pnpm',
              args: ['run', 'dev'],
              reuseExisting: true,
              env: { NUXT_TELEMETRY_DISABLED: '1' },
              inheritEnv,
            },
      },
    },
  ],
} satisfies E2EConfig;
