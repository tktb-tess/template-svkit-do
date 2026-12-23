<script lang="ts">
  import { getMemos, deleteMemo } from '#lib/remote/do.remote.ts';
</script>

<svelte:boundary>
  <ul class="memo-list">
    {#each await getMemos() as memo (memo.memoid)}
      <li class="memo-item">
        <button
          type="button"
          onclick={() => {
            deleteMemo(memo.memoid);
            getMemos().refresh();
          }}
        >
          Delete
        </button>
        <h2>{memo.title}</h2>
        <p>Category: {memo.category}</p>
        <p>{memo.text}</p>
      </li>
    {/each}
  </ul>

  {#snippet pending()}
    <p>loading...</p>
  {/snippet}
  {#snippet failed(err, reset)}
    <p>{err instanceof Error ? err.message : 'Error: unidentified'}</p>
    <button type="button" onclick={() => reset()}>Reset</button>
  {/snippet}
</svelte:boundary>

<style>
  @layer components {
    .memo-list {
      display: grid;
      grid-template-columns: auto;
      gap: 1rem;
    }

    .memo-item {
      display: grid;
      border: solid 1px hsl(from canvasText h s l / 30%);
      gap: 0.25rem;
      border-radius: 0.25rem;
    }
  }
</style>
