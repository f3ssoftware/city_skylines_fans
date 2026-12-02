<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import GameFigure from '../GameFigure.vue'

const { t } = useI18n()
</script>

<template>
  <p>{{ t('whatItIs.p0') }}</p>
  <p>{{ t('whatItIs.p1') }}</p>
  <GameFigure id="skyline" />
  <p>{{ t('whatItIs.p2') }}</p>
  <p>{{ t('whatItIs.p3') }}</p>
  <GameFigure id="walkway" />
  <p>{{ t('whatItIs.p4') }}</p>
</template>
