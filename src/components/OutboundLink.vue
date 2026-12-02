<script setup lang="ts">
defineProps<{ href: string }>()
</script>

<template>
  <a :href="href" rel="noreferrer"><slot /></a>
</template>
