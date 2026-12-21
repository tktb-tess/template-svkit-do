import { defineConfig, bindings } from 'cf/config';
import type { CloudflareConfig } from 'cf/config';
import { workerConfig } from '../do/cloudflare.config.ts';

export default defineConfig({
  worker: {
    name: 'template-svkit-do-s',
    compatibilityDate: '2026-12-08',
    compatibilityFlags: ['nodejs_compat'],
    observability: {
      logs: { enabled: true },
      traces: { enabled: true },
      issues: { enabled: true },
    },
    workersDev: true,
    previewUrls: false,
    env: {
      TEMPLATE_DO: bindings.durableObject({
        worker: workerConfig,
        exportName: 'TemplateDO',
      }),
    },
  },
} as const satisfies CloudflareConfig);
