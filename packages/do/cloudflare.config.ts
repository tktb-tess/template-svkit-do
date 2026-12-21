import { defineConfig, defineWorker, exports } from 'cf/config';
import type { WorkerConfig, CloudflareConfig } from 'cf/config';
import * as entrypoint from './src/index.ts' with { type: 'cf-worker' };

export const workerConfig = defineWorker({
  name: 'template-svkit-do-d',
  entrypoint,
  compatibilityDate: '2026-12-08',
  compatibilityFlags: ['nodejs_compat'],
  observability: {
    logs: { enabled: true },
    traces: { enabled: true },
    issues: { enabled: true },
  },
  workersDev: false,
  previewUrls: false,
  exports: {
    TemplateDO: exports.durableObject({
      state: 'created',
      storage: 'sqlite',
    }),
  },
} as const satisfies WorkerConfig);

export default defineConfig({
  worker: workerConfig,
} as const satisfies CloudflareConfig);
