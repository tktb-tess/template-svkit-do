<script lang="ts">
  import { getAllMemos, deleteMemo } from '#lib/remote/do.remote.ts';
</script>

<h2>Memo list</h2>

<svelte:boundary>
  <ul class="memo-list">
    {#each await getAllMemos() as memo (memo.memoid)}
      {const deleteMemox = $derived(deleteMemo.for(memo.memoid))}
      <li class="memo-item">
        <form class="del-btn" {...deleteMemox}>
          <input {...deleteMemox.fields.memoid.as('hidden', memo.memoid)} />
          <button class="btn-theme-1 hov foc">Delete</button>
        </form>
        <h2>{memo.title}</h2>
        <p>Category: {memo.category}</p>
        <pre>{memo.text}</pre>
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
    h2 {
      text-align: center;
    }

    .memo-list {
      display: grid;
      grid-template-columns: auto;
      gap: 1rem;
    }

    .memo-item {
      display: grid;
      border: solid 1px var(--color-border);
      gap: 0.25rem;
      border-radius: 0.25rem;
      padding: 2rem 1rem;
    }

    .del-btn {
      display: flex;
      justify-content: safe flex-end;
    }

    pre {
      white-space: pre-wrap;
      font-family: monospace;
    }
  }
</style>
