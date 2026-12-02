<script setup lang="ts">
import Chapter from '../Chapter.vue'
import Checked from '../Checked.vue'
import { editions, intro } from '../../content/editions'
import { gameName } from '../../content/types'
</script>

<template>
  <Chapter id="editions" title="Editions and expansions" :order="5">
    <p>{{ intro }}</p>
    <article v-for="edition in editions" :key="edition.name" class="entry">
      <h3>{{ edition.name }}</h3>
      <p class="entry-meta">{{ gameName[edition.game] }}</p>
      <p>{{ edition.summary }}</p>
      <p>{{ edition.audience }}</p>
      <p>
        <a :href="edition.storeUrl" rel="noreferrer">Store page</a>
      </p>
      <Checked :date="edition.checkedOn" />
    </article>
  </Chapter>
</template>
