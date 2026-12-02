<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { formatChecked } from '../utils/format-date'

defineProps<{ date: string }>()

const { t, locale } = useI18n()
</script>

<template>
  <p class="checked">{{ t('ui.checked', { date: formatChecked(date, locale) }) }}</p>
</template>
