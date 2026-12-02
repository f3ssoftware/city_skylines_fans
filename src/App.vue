<script setup lang="ts">
import { useHead } from '@unhead/vue'
import Book from './components/Book.vue'

useHead({
  title: 'Cities: Skylines',
  htmlAttrs: { lang: 'en' },
  meta: [
    {
      name: 'description',
      content:
        'A fan-made guide to Cities: Skylines and Cities: Skylines II: what the games are, where to buy them, and where mods and cheats live.',
    },
  ],
})
</script>

<template>
  <Book />
</template>
