<script lang="ts">
  import '#style/app.css';
  import { APP_NAME } from '$app/env/public';
  import { asset } from '$app/paths';
  import type { LayoutProps } from './$types';

  const { children }: LayoutProps = $props();
</script>

<svelte:head>
  <link rel="icon" type="image/svg+xml" href={asset('favicon.svg')} />
  <title>{APP_NAME}</title>
</svelte:head>

<div class="root">
  <header>
    <h1>{APP_NAME}</h1>
  </header>
  <aside class="l-side"></aside>
  <main>
    {@render children()}
  </main>
  <aside class="r-side"></aside>
  <footer></footer>
</div>

<style>
  @layer components {
    .root {
      display: grid;
      min-block-size: 100dvb;

      grid-template-areas:
        'h h h'
        'l m r'
        'f f f';

      grid-template-rows: auto 1fr auto;

      grid-template-columns:
        minmax(min(16rem, 50%), 1fr)
        minmax(0, 72rem)
        minmax(min(16rem, 50%), 1fr);

      @media (width < 80rem) {
        grid-template-areas: 'h' 'm' 'f';
        grid-template-columns: auto;
      }
    }

    header,
    aside,
    footer {
      background-color: var(--color-side);
    }

    aside {
      display: flow-root;

      @media (width < 80rem) {
        display: none;
      }
    }

    header {
      grid-area: h;
      display: grid;
      place-items: safe center;
      padding-block: 3rem;

      > h1 {
        font-size: 2.5rem;
        font-weight: 250;
      }
    }

    .l-side {
      grid-area: l;
    }

    main {
      grid-area: m;
      display: grid;
      grid-template-columns: auto;
      gap: 1rem;
      align-content: flex-start;
      padding-inline: 1rem;
      padding-block: 3rem;
    }

    .r-side {
      grid-area: r;
    }

    footer {
      grid-area: f;
      display: flow-root;
    }
  }
</style>
