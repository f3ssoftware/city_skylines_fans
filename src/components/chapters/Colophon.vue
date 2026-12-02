<script setup lang="ts">
import Chapter from '../Chapter.vue'
import { disclaimer, imageCredit, imageRule } from '../../content/colophon'
import { editionCheckedOn, formatChecked } from '../../content/format'
</script>

<template>
  <Chapter id="colophon" title="Colophon" :order="10">
    <p>{{ disclaimer }}</p>
    <p>{{ imageRule }}</p>
    <p>{{ imageCredit }}</p>
    <p>This edition of the book is dated {{ formatChecked(editionCheckedOn) }}.</p>
  </Chapter>
</template>
