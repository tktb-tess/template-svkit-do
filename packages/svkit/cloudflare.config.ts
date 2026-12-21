import { defineConfig, bindings } from 'cf/config';
import { workerConfig } from '../do/cloudflare.config.ts';

export default defineConfig({
  worker: {
    name: 'template-svkit-do-s',
    compatibilityDate: '2026-12-08',
    compatibilityFlags: ['nodejs_compat'],
    observability: { enabled: true },
    workersDev: true,
    previewUrls: false,
    assets: { notFoundHandling: 'none' },
    env: {
      MEIN_DO: bindings.durableObject({
        worker: workerConfig,
        exportName: 'MeinDO',
      }),
    },
  },
});
