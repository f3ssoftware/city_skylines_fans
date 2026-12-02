<script setup lang="ts">
defineProps<{
  src: string
  alt: string
  credit: string
}>()
</script>

<template>
  <figure class="figure">
    <img :src="src" :alt="alt" />
    <figcaption>{{ credit }}</figcaption>
  </figure>
</template>
