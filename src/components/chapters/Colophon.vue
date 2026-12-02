<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { editionCheckedOn } from '../../content/edition'
import { formatChecked } from '../../utils/format-date'

const { t, locale } = useI18n()
</script>

<template>
  <p>{{ t('colophon.disclaimer') }}</p>
  <p>{{ t('colophon.imageRule') }}</p>
  <p>{{ t('colophon.imageCredit') }}</p>
  <p>{{ t('ui.editionDated', { date: formatChecked(editionCheckedOn, locale) }) }}</p>
</template>
