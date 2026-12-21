import { defineConfig } from 'vite-plus';

export default defineConfig({
  fmt: {
    ignorePatterns: ['pnpm-lock.yaml'],
    useTabs: false,
    tabWidth: 2,
    sortPackageJson: true,
    singleQuote: true,
    svelte: true,
  },
  lint: {
    jsPlugins: [{ name: 'vite-plus', specifier: 'vite-plus/oxlint-plugin' }],
    rules: { 'vite-plus/prefer-vite-plus-imports': 'error' },
    // VSCodeのoxc拡張機能が `--runExternalCode` ありでlintできないため、設定をオフにし、CLI上でフラグを渡す
    // options: { typeAware: true, typeCheck: true },
  },
});
