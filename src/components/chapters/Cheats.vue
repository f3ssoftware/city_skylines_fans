<script setup lang="ts">
import Chapter from '../Chapter.vue'
import Checked from '../Checked.vue'
import {
  cheats,
  commandWarning,
  emptyGroup,
  modGroupNote,
  warning,
} from '../../content/cheats'
import {
  cheatKindLabel,
  cheatKinds,
  gameName,
  games,
  type CheatKind,
  type GameId,
} from '../../content/types'

function entriesFor(kind: CheatKind, game: GameId) {
  return cheats.filter((cheat) => cheat.kind === kind && cheat.game === game)
}
</script>

<template>
  <Chapter id="cheats" title="Cheats and commands" :order="8">
    <p class="warning">{{ warning }}</p>
    <section v-for="kind in cheatKinds" :key="kind" class="link-group">
      <h3>{{ cheatKindLabel[kind] }}</h3>
      <p v-if="kind === 'command'" class="warning">{{ commandWarning }}</p>
      <p v-if="kind === 'mod'">{{ modGroupNote }}</p>
      <template v-for="game in games" :key="game">
        <p v-if="entriesFor(kind, game).length === 0">
          {{ gameName[game] }} {{ emptyGroup }}
        </p>
        <article
          v-for="cheat in entriesFor(kind, game)"
          :key="`${cheat.game}-${cheat.name}`"
          class="entry"
        >
          <h4>{{ cheat.name }}</h4>
          <p class="entry-meta">{{ gameName[cheat.game] }} · {{ cheat.platform }}</p>
          <p v-if="cheat.kind === 'command'"><q>{{ cheat.entry }}</q></p>
          <p v-else>{{ cheat.entry }}</p>
          <p>{{ cheat.effect }}</p>
          <p>This can affect achievements and saves.</p>
          <Checked :date="cheat.checkedOn" />
        </article>
      </template>
    </section>
  </Chapter>
</template>
