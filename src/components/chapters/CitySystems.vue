<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import GameFigure from '../GameFigure.vue'
import PanelSwitch from '../PanelSwitch.vue'
import { systemIds } from '../../content/systems'
import { usePanelItems } from '../../composables/usePanelItems'

const { t } = useI18n()
const systems = usePanelItems(systemIds, (id) => t(`systems.items.${id}.title`))
</script>

<template>
  <p>{{ t('systems.intro') }}</p>
  <GameFigure id="routes" />
  <PanelSwitch :label="t('systems.label')" :items="systems">
    <template v-for="system in systems" :key="system.id" #[system.id]>
      <p>{{ t(`systems.items.${system.id}.text`) }}</p>
      <GameFigure v-if="system.id === 'roads'" id="roads" />
      <GameFigure v-if="system.id === 'services'" id="station" />
      <GameFigure v-if="system.id === 'traffic'" id="traffic" />
    </template>
  </PanelSwitch>
</template>
