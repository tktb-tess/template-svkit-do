import cloudflare from '@sveltejs/adapter-cloudflare';
import { sveltekit, type Config } from '@sveltejs/kit/vite';
import { defineConfig, type UserConfig } from 'vite';

const kitConfig: Config = {
  adapter: cloudflare(),
  compilerOptions: {
    runes: (o) =>
      o.filename.split(/[/\\]/).includes('node_modules') ? undefined : true,
    experimental: { async: true },
  },
  experimental: { remoteFunctions: true },
};

export default defineConfig(async (_env): Promise<UserConfig> => {
  return {
    plugins: [sveltekit(kitConfig)],
    server: { port: 8000 },
    preview: { port: 8000 },
    build: { minify: 'oxc' },
  };
});
