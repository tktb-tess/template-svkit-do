<script lang="ts">
  import '#style/app.css';
  import { APP_NAME } from '$app/env/public';
  import { asset } from '$app/paths';
  import type { LayoutProps } from './$types';

  let { children }: LayoutProps = $props();
</script>

<svelte:head>
  <link rel="icon" type="image/svg+xml" href={asset('favicon.svg')} />
  <title>{APP_NAME}</title>
</svelte:head>

{@render children()}
