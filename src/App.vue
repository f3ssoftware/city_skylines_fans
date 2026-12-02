<script setup lang="ts">
import { computed } from 'vue'
import { useHead } from '@unhead/vue'
import { useI18n } from 'vue-i18n'
import Book from './components/Book.vue'
import { useLocaleQuery } from './composables/useLocaleQuery'

const { t, locale } = useI18n()
useLocaleQuery()

useHead({
  title: computed(() => t('meta.title')),
  htmlAttrs: { lang: computed(() => locale.value) },
  meta: [
    {
      name: 'description',
      content: computed(() => t('meta.description')),
    },
  ],
})
</script>

<template>
  <Book />
</template>
