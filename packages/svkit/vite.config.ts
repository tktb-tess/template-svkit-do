import cloudflare from '@sveltejs/adapter-cloudflare';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig, lazyPlugins } from 'vite-plus';

export default defineConfig(() => {
  const svPlugin = sveltekit({
    adapter: cloudflare(),
    experimental: { remoteFunctions: true },
    paths: {
      origin: 'https://template-svkit-do.akane-tkotova.workers.dev',
    },
    compilerOptions: {
      runes: (o) => (o.filename.split(/[/\\]/).includes('node_modules') ? undefined : true),
      experimental: { async: true },
    },
  });

  return {
    plugins: lazyPlugins(() => [svPlugin]),
    build: { minify: 'oxc' },
    server: { port: 8000 },
    preview: { port: 8000 },
  };
});
