<script setup lang="ts">
defineProps<{ summary: string }>()
</script>

<template>
  <details class="aside">
    <summary>{{ summary }}</summary>
    <div class="aside-body">
      <slot />
    </div>
  </details>
</template>
