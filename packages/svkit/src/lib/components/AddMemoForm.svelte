<script lang="ts">
  import { addMemo } from '#lib/remote/do.remote.ts';
</script>

<form class="memo-form" {...addMemo}>
  <label class="title">
    <span>Title</span>
    <input {...addMemo.fields.title.as('text')} />
  </label>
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
  <label class="text">
    <span>Text</span>
    <textarea {...addMemo.fields.text.as('text')}></textarea>
  </label>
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
      }

      > label > input {
        appearance: none;
        position: absolute;
        block-size: 1px;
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
  }
</style>
