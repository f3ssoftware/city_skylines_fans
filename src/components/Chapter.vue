<script setup lang="ts">
defineProps<{
  id: string
  title: string
  order: number
}>()
</script>

<template>
  <section :id="id" class="chapter">
    <p class="kicker">Chapter {{ String(order).padStart(2, '0') }}</p>
    <h2>{{ title }}</h2>
    <div class="chapter-body">
      <slot />
    </div>
  </section>
</template>
