<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import FigureSlot from './FigureSlot.vue'
import { figureSourceUrl, figures, type FigureId } from '../content/figures'

defineProps<{
  id: FigureId
  eager?: boolean
}>()

const { t } = useI18n()
</script>

<template>
  <FigureSlot
    :src="figures[id]"
    :alt="t(`figures.${id}`)"
    :credit="t('figures.credit')"
    :source-url="figureSourceUrl"
    :eager="eager"
  />
</template>
