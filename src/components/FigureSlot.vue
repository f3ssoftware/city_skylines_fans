<script setup lang="ts">
import OutboundLink from './OutboundLink.vue'

withDefaults(
  defineProps<{
    src: string
    alt: string
    credit: string
    sourceUrl?: string
    eager?: boolean
    width?: number
    height?: number
  }>(),
  { width: 1920, height: 1080 },
)
</script>

<template>
  <figure class="figure">
    <img
      :src="src"
      :alt="alt"
      :width="width"
      :height="height"
      :loading="eager ? 'eager' : 'lazy'"
      decoding="async"
      referrerpolicy="no-referrer"
    />
    <figcaption>
      <OutboundLink v-if="sourceUrl" :href="sourceUrl">{{ credit }}</OutboundLink>
      <template v-else>{{ credit }}</template>
    </figcaption>
  </figure>
</template>
