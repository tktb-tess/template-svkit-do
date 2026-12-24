import { defineConfig, bindings } from 'cf/config';
import { workerConfig } from '../do/cloudflare.config.ts';

export default defineConfig({
  worker: {
    name: 'template-svkit-do',
    compatibilityDate: '2026-12-08',
    compatibilityFlags: ['nodejs_compat'],
    observability: {
      logs: { enabled: true },
      traces: { enabled: true },
      issues: { enabled: true },
    },
    workersDev: false,
    previewUrls: false,
    domains: ['template-svkit-do.tktb-tess.dev'],
    env: {
      TEMPLATE_DO: bindings.durableObject({
        worker: workerConfig,
        exportName: 'TemplateDO',
      }),
      APP_NAME: bindings.text('SvelteKit + Durable Objects'),
    },
  },
});
