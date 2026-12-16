import { defineConfig } from 'vite-plus';

export default defineConfig({
  fmt: {
    ignorePatterns: [],
    useTabs: false,
    tabWidth: 2,
    sortPackageJson: true,
    singleQuote: true,
    svelte: true,
  },
  lint: {
    options: { typeAware: true, typeCheck: true },
  },
});
