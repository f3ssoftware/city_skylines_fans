<script setup lang="ts">
import Chapter from '../Chapter.vue'
import { intro, steps } from '../../content/first-hour'
</script>

<template>
  <Chapter id="first-hour" title="Your first hour" :order="3">
    <p>{{ intro }}</p>
    <ol class="steps">
      <li v-for="(step, index) in steps" :key="index">{{ step }}</li>
    </ol>
  </Chapter>
</template>
