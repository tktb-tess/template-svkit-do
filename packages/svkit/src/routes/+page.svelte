<script lang="ts">
  import MemoList from '#lib/components/MemoList.svelte';
  import AddMemoForm from '#lib/components/AddMemoForm.svelte';
  import { APP_NAME } from '$app/env/public';
</script>

<h1>{APP_NAME}</h1>
<AddMemoForm />
<h2>Memo List</h2>
<MemoList />
