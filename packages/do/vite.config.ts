import { defineConfig, lazyPlugins } from 'vite-plus';
import { cloudflare } from '@cloudflare/vite-plugin';

export default defineConfig((_env) => {
  return {
    plugins: lazyPlugins(() => [cloudflare()]),
    build: { minify: 'oxc' },
    server: { port: 4000 },
    preview: { port: 4000 },
  };
});
