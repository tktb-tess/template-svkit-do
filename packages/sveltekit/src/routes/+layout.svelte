<script lang="ts">
  import '#style/app.css';

  const { children } = $props();
</script>

<svelte:head>
  <title>svkit-do-template</title>
</svelte:head>

{@render children()}
