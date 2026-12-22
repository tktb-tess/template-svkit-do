<script lang="ts">
  import MemoList from '#lib/components/MemoList.svelte';
  import { APP_NAME } from '$app/env/public';
</script>

<h1>{APP_NAME}</h1>
<MemoList />
