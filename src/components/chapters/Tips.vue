<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import CheckedOn from '../CheckedOn.vue'
import GameFigure from '../GameFigure.vue'
import OutboundLink from '../OutboundLink.vue'
import PanelSwitch from '../PanelSwitch.vue'
import { furtherReading, tipIds } from '../../content/tips'
import { usePanelItems } from '../../composables/usePanelItems'

const { t } = useI18n()
const tips = usePanelItems(tipIds, (id) => t(`tips.${id}.title`))
</script>

<template>
  <PanelSwitch :label="t('tips.label')" :items="tips">
    <template v-for="tip in tips" :key="tip.id" #[tip.id]>
      <p>{{ t(`tips.${tip.id}.failure`) }}</p>
      <p>{{ t(`tips.${tip.id}.tryThis`) }}</p>
      <GameFigure v-if="tip.id === 'traffic'" id="nightRoad" />
    </template>
  </PanelSwitch>
  <section class="link-group">
    <h3>{{ t('ui.furtherReading') }}</h3>
    <ul>
      <li v-for="link in furtherReading" :key="link.url">
        <OutboundLink :href="link.url">{{ t(`reading.${link.id}`) }}</OutboundLink>
        <CheckedOn :date="link.checkedOn" />
      </li>
    </ul>
  </section>
</template>
