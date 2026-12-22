<script lang="ts">
  import { getMemos } from '#lib/remote/do.remote.ts';
</script>

<svelte:boundary>
  {const memos = await getMemos()}

  <ul class="memo-list">
    {#each memos as memo (memo.id)}
      <li class="memo-item">
        <h2>{memo.title}</h2>
        <p>Category: {memo.category}</p>
        <p>{memo.text}</p>
      </li>
    {/each}
  </ul>

  {#snippet pending()}
    <p>loading...</p>
  {/snippet}
  {#snippet failed(err)}
    <p>{err instanceof Error ? err.message : 'Error: unidentified'}</p>
  {/snippet}
</svelte:boundary>

<style>
  @layer components {
    .memo-list {
      display: grid;
      grid-template-columns: auto;
      gap: 2rem;
    }

    .memo-item {
      display: grid;
      border: solid 1px canvasText;
      border-radius: 0.25rem;
    }
  }
</style>
