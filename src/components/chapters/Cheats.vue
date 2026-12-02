<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import CheckedOn from '../CheckedOn.vue'
import PanelSwitch from '../PanelSwitch.vue'
import { cheatsFor } from '../../content/cheats'
import { cheatKinds, gameName, games } from '../../content/types'
import { usePanelItems } from '../../composables/usePanelItems'

const { t } = useI18n()

const kindKey = {
  'built-in': 'builtIn',
  command: 'command',
  mod: 'mod',
} as const

const kindItems = usePanelItems(cheatKinds, (kind) => t(`cheats.kinds.${kindKey[kind]}`))

const groups = computed(() =>
  cheatKinds.map((kind) => ({
    kind,
    byGame: games.map((game) => ({
      game,
      entries: cheatsFor(kind, game),
    })),
  })),
)
</script>

<template>
  <p class="warning">{{ t('cheats.warning') }}</p>
  <PanelSwitch :label="t('cheats.label')" :items="kindItems">
    <template v-for="group in groups" :key="group.kind" #[group.kind]>
      <p v-if="group.kind === 'command'" class="warning">{{ t('cheats.commandWarning') }}</p>
      <p v-if="group.kind === 'mod'">{{ t('cheats.modNote') }}</p>
      <template v-for="column in group.byGame" :key="column.game">
        <p v-if="column.entries.length === 0">{{ t('cheats.empty') }}</p>
        <article
          v-for="cheat in column.entries"
          :key="`${cheat.game}-${cheat.name}`"
          class="entry"
        >
          <h3>{{ cheat.name }}</h3>
          <p class="entry-meta">{{ gameName[cheat.game] }} · {{ cheat.platform }}</p>
          <p v-if="cheat.kind === 'command'"><q>{{ cheat.entry }}</q></p>
          <p v-else>{{ cheat.entry }}</p>
          <p>{{ cheat.effect }}</p>
          <p>{{ t('cheats.saveNote') }}</p>
          <CheckedOn :date="cheat.checkedOn" />
        </article>
      </template>
    </template>
  </PanelSwitch>
</template>
