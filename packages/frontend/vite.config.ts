import adapter from '@sveltejs/adapter-cloudflare';
import { sveltekit, type Config } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

const kitConfig: Config = {
  adapter: adapter(),
  compilerOptions: {
    runes: (o) => (o.filename.split(/[/\\]/).includes('node_modules') ? undefined : true),
    experimental: { async: true },
  },
  experimental: { remoteFunctions: true },
};

export default defineConfig({
  plugins: [sveltekit(kitConfig)],
  server: { port: 8000 },
  preview: { port: 8000 },
});
