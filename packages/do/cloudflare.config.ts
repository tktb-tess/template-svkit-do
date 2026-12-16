import { defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'template-do',
    compatibilityDate: '2026-12-08',
    compatibilityFlags: ['nodejs_compat'],
    observability: { enabled: true },
    assets: { notFoundHandling: 'single-page-application' },
  },
});
