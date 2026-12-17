<script lang="ts">
  import { onMount } from 'svelte';

  export let slug = 'your-space-slug';
  const SCRIPT_SRC = 'https://getvouchkit.cloud.run/embed.js';

  onMount(() => {
    if (document.querySelector(`script[src="${SCRIPT_SRC}"]`)) return;
    const script = document.createElement('script');
    script.src = SCRIPT_SRC;
    script.async = true;
    document.body.appendChild(script);
  });
</script>

<div data-vouchkit-space={slug}></div>
