<script lang="ts">
  import { ColorScheme } from '#lib/modules/colorScheme.ts';
  import { onMount } from 'svelte';

  let colorScheme = $state<ColorScheme>('light dark');
  let inited = $state(false);

  onMount(() => {
    const v = localStorage.getItem('color-scheme');
    colorScheme = ColorScheme.test(v) ? v : 'light dark';
    inited = true;
  });

  $effect(() => {
    if (!inited) return;
    const root = document.documentElement;
    root.setAttribute('data-color-scheme', colorScheme);
    localStorage.setItem('color-scheme', colorScheme);
  });
</script>

{#if inited}
  <div class="cs-btns">
    <label class="btn-theme-1 hov">
      <input class="sr-only" type="radio" value="light dark" bind:group={colorScheme} />
      Default
    </label>
    <label class="btn-theme-1 hov">
      <input class="sr-only" type="radio" value="light" bind:group={colorScheme} />
      Light
    </label>
    <label class="btn-theme-1 hov">
      <input class="sr-only" type="radio" value="dark" bind:group={colorScheme} />
      Dark
    </label>
  </div>
{/if}

<style>
  @layer components {
    .cs-btns {
      display: flex;
      justify-content: safe flex-end;
      gap: 1rem;
    }

    label {
      position: relative;
      min-inline-size: 0;
    }

    label:has(> input:checked) {
      background-color: canvas;
      color: var(--color-btn);
    }

    label:has(> input:focus-visible) {
      outline: solid 1px canvasText;
    }

    input {
      appearance: none;
    }
  }
</style>
