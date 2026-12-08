<script lang="ts">
  let count = $state(0);
</script>

<h2>Count: {count}</h2>
<button
  type="button"
  onclick={(ev) => {
    ev.preventDefault();
    count++;
  }}
>
  increment
</button>
