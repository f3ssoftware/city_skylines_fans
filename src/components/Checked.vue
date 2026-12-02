<script setup lang="ts">
import { formatChecked } from '../content/format'

defineProps<{ date: string }>()
</script>

<template>
  <p class="checked">Checked {{ formatChecked(date) }}</p>
</template>
