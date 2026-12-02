<script setup lang="ts">
import Chapter from '../Chapter.vue'
import Checked from '../Checked.vue'
import Expandable from '../Expandable.vue'
import { emptyPurpose, installSteps, intro, mods, platforms } from '../../content/mods'
import { gameName, purposeLabel, purposes, type ModPurpose } from '../../content/types'

function modsFor(purpose: ModPurpose) {
  return mods.filter((mod) => mod.purpose === purpose)
}
</script>

<template>
  <Chapter id="mods" title="Mods" :order="7">
    <p v-for="(paragraph, index) in intro" :key="index">{{ paragraph }}</p>
    <ul>
      <li v-for="platform in platforms" :key="platform.url">
        <a :href="platform.url" rel="noreferrer">{{ platform.name }}</a>
        <span class="entry-meta">{{ gameName[platform.game] }}</span>
        <Checked :date="platform.checkedOn" />
      </li>
    </ul>
    <Expandable summary="How to install a mod">
      <ol class="steps">
        <li v-for="(step, index) in installSteps" :key="index">{{ step }}</li>
      </ol>
    </Expandable>
    <section v-for="purpose in purposes" :key="purpose" class="link-group">
      <h3>{{ purposeLabel[purpose] }}</h3>
      <p v-if="modsFor(purpose).length === 0">{{ emptyPurpose }}</p>
      <article v-for="mod in modsFor(purpose)" :key="mod.url" class="entry">
        <h4>{{ mod.name }}</h4>
        <p class="entry-meta">{{ gameName[mod.game] }}</p>
        <p>{{ mod.summary }}</p>
        <p><a :href="mod.url" rel="noreferrer">Mod page</a></p>
        <Checked :date="mod.checkedOn" />
      </article>
    </section>
  </Chapter>
</template>
