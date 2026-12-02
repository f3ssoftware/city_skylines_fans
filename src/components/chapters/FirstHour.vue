<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import GameFigure from '../GameFigure.vue'
import PanelSwitch from '../PanelSwitch.vue'
import { stepIds } from '../../content/first-hour'
import { usePanelItems } from '../../composables/usePanelItems'

const { t } = useI18n()
const steps = usePanelItems(stepIds, (id) => t(`firstHour.steps.${id}.title`))
</script>

<template>
  <p>{{ t('firstHour.intro') }}</p>
  <GameFigure id="young" />
  <PanelSwitch :label="t('firstHour.label')" :items="steps">
    <template v-for="step in steps" :key="step.id" #[step.id]>
      <p>{{ t(`firstHour.steps.${step.id}.text`) }}</p>
      <GameFigure v-if="step.id === 'arrival'" id="bus" />
    </template>
  </PanelSwitch>
</template>
