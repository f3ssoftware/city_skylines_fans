<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import CheckedOn from '../CheckedOn.vue'
import Expandable from '../Expandable.vue'
import OutboundLink from '../OutboundLink.vue'
import PanelSwitch from '../PanelSwitch.vue'
import { modsFor, platforms } from '../../content/mods'
import { gameName, purposes } from '../../content/types'
import { usePanelItems } from '../../composables/usePanelItems'

const { t } = useI18n()
const introKeys = ['p0', 'p1'] as const
const installSteps = ['s0', 's1', 's2'] as const
const purposeItems = usePanelItems(purposes, (purpose) => t(`mods.purposes.${purpose}`))

const panels = computed(() =>
  purposes.map((purpose) => ({
    purpose,
    entries: modsFor(purpose),
  })),
)
</script>

<template>
  <p v-for="key in introKeys" :key="key">{{ t(`mods.${key}`) }}</p>
  <ul>
    <li v-for="platform in platforms" :key="platform.url">
      <OutboundLink :href="platform.url">{{ platform.name }}</OutboundLink>
      <span class="entry-meta">{{ gameName[platform.game] }}</span>
      <CheckedOn :date="platform.checkedOn" />
    </li>
  </ul>
  <Expandable :summary="t('mods.howTo')">
    <ol class="steps">
      <li v-for="step in installSteps" :key="step">{{ t(`mods.${step}`) }}</li>
    </ol>
  </Expandable>
  <PanelSwitch :label="t('mods.label')" :items="purposeItems">
    <template v-for="panel in panels" :key="panel.purpose" #[panel.purpose]>
      <p v-if="panel.entries.length === 0">{{ t('mods.empty') }}</p>
      <article v-for="mod in panel.entries" :key="mod.url" class="entry">
        <h3>{{ mod.name }}</h3>
        <p class="entry-meta">{{ gameName[mod.game] }}</p>
        <p>{{ mod.summary }}</p>
        <p>
          <OutboundLink :href="mod.url">{{ t('ui.modPage') }}</OutboundLink>
        </p>
        <CheckedOn :date="mod.checkedOn" />
      </article>
    </template>
  </PanelSwitch>
</template>
