<script setup lang="ts">
import Chapter from '../Chapter.vue'
import FigureSlot from '../FigureSlot.vue'
import { figures, paragraphs } from '../../content/what-it-is'
</script>

<template>
  <Chapter id="what-it-is" title="What Cities: Skylines is" :order="2">
    <p v-for="(paragraph, index) in paragraphs" :key="index">{{ paragraph }}</p>
    <FigureSlot
      v-for="figure in figures"
      :key="figure.src"
      :src="figure.src"
      :alt="figure.alt"
      :credit="figure.credit"
    />
  </Chapter>
</template>
