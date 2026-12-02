<script setup lang="ts">
import Chapter from '../Chapter.vue'
import Checked from '../Checked.vue'
import { buyerNotes, opinion, stores } from '../../content/stores'
import { gameName, games } from '../../content/types'

function storesFor(game: (typeof games)[number]) {
  return stores.filter((link) => link.game === game)
}
</script>

<template>
  <Chapter id="download" title="Download and store links" :order="6">
    <p v-for="(note, index) in buyerNotes" :key="index">{{ note }}</p>
    <aside class="opinion">
      <p class="opinion-label">Opinion</p>
      <p>{{ opinion }}</p>
    </aside>
    <section v-for="game in games" :key="game" class="link-group">
      <h3>{{ gameName[game] }}</h3>
      <ul>
        <li v-for="link in storesFor(game)" :key="link.url">
          <a :href="link.url" rel="noreferrer">{{ link.seller }}</a>
          <span class="entry-meta">{{ link.platform }}</span>
          <Checked :date="link.checkedOn" />
        </li>
      </ul>
    </section>
  </Chapter>
</template>
