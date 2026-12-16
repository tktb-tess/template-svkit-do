import cloudflare from '@sveltejs/adapter-cloudflare';
import { sveltekit, type Config } from '@sveltejs/kit/vite';
import { defineConfig, lazyPlugins } from 'vite-plus';

const kitConfig: Config = {
  adapter: cloudflare(),
  compilerOptions: {
    runes: (o) => (o.filename.split(/[/\\]/).includes('node_modules') ? undefined : true),
    experimental: { async: true },
  },
  experimental: { remoteFunctions: true },
};

export default defineConfig({
  plugins: lazyPlugins(() => [sveltekit(kitConfig)]),
  build: { minify: 'oxc' },
  server: { port: 8000 },
  preview: { port: 8000 },
});
