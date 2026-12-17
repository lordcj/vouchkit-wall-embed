<script setup lang="ts">
import { onMounted } from 'vue';

const props = defineProps<{
  slug: string;
}>();

const SCRIPT_SRC = 'https://getvouchkit.cloud.run/embed.js';

onMounted(() => {
  if (document.querySelector(`script[src="${SCRIPT_SRC}"]`)) return;
  const script = document.createElement('script');
  script.src = SCRIPT_SRC;
  script.async = true;
  document.body.appendChild(script);
});
</script>

<template>
  <div :data-vouchkit-space="props.slug" />
</template>
