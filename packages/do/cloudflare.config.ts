import { defineConfig, defineWorker, exports } from 'cf/config';
import * as entrypoint from './src/index.ts' with { type: 'cf-worker' };

export const workerConfig = defineWorker({
  name: 'template-do',
  entrypoint,
  compatibilityDate: '2026-12-08',
  compatibilityFlags: ['nodejs_compat'],
  observability: { enabled: true },
  assets: { notFoundHandling: 'single-page-application' },
  workersDev: false,
  previewUrls: false,
  exports: {
    MeinDO: exports.durableObject({
      state: 'created',
      storage: 'sqlite',
    }),
  },
});

export default defineConfig({
  worker: workerConfig,
});
