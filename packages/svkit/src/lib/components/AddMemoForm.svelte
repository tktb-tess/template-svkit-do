<script lang="ts">
  import { addMemo } from '#lib/remote/do.remote.ts';
</script>

<form class="memo-form" {...addMemo}>
  <label class="title">
    <span>Title</span>
    <input {...addMemo.fields.title.as('text')} required />
  </label>
  {#each addMemo.fields.title.issues() as issue}
    <p class="issue">{issue.message}</p>
  {/each}
  <h3>Category</h3>
  <div class="category">
    <label>
      <input {...addMemo.fields.category.as('radio', 'todo', true)} />
      Todo
    </label>
    <label>
      <input {...addMemo.fields.category.as('radio', 'info')} />
      Info
    </label>
    <label>
      <input {...addMemo.fields.category.as('radio', 'caution')} />
      Caution
    </label>
  </div>
  {#each addMemo.fields.category.issues() as issue}
    <p class="issue">{issue.message}</p>
  {/each}
  <label class="text">
    <span>Text</span>
    <textarea {...addMemo.fields.text.as('text')} required></textarea>
  </label>
  {#each addMemo.fields.text.issues() as issue}
    <p class="issue">{issue.message}</p>
  {/each}
  <button class="add-btn">Add</button>
</form>

<style>
  @layer components {
    .memo-form {
      display: grid;
      grid-template-columns: auto;
      gap: 1rem;
      text-align: center;
    }

    input,
    textarea {
      text-align: start;
    }

    .category {
      display: flex;
      gap: 1.5rem;
      justify-content: safe center;

      > label {
        display: block;
        border: solid 1px var(--color-border);
        position: relative;
        min-inline-size: 0;
        padding-inline: 0.5rem;
        cursor: pointer;

        @media (any-hover: hover) {
          &:hover {
            background-color: hsl(from canvasText h s l / 15%);
          }
        }
      }

      > label > input {
        appearance: none;
        position: absolute;
        inset-block-start: 0;
        inset-inline-start: 0;
        block-size: 1px;
        inline-size: 1px;
        margin: -1px;
        white-space: no-wrap;
        overflow: clip;
        clip-path: inset(50%);
        outline: none;
      }

      > label:has(> input:checked) {
        background-color: canvasText;
        color: canvas;
      }

      > label:has(> input:focus-visible) {
        outline: solid 1px;
      }
    }

    .text {
      display: grid;
      gap: 0.5rem;
      justify-items: safe center;
    }

    textarea {
      display: block;
      inline-size: 100%;
      min-block-size: 300px;
    }

    .title {
      display: flex;
      gap: 0.5rem;
      justify-content: safe center;

      > * {
        min-inline-size: 0;
      }
    }

    button {
      justify-self: safe center;
    }

    .issue {
      color: light-dark(red, yellow);
    }
  }
</style>
