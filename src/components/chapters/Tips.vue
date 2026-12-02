<script setup lang="ts">
import Chapter from '../Chapter.vue'
import Checked from '../Checked.vue'
import { furtherReading, tips } from '../../content/tips'
</script>

<template>
  <Chapter id="tips" title="Tips when a city starts to fail" :order="9">
    <section v-for="tip in tips" :key="tip.id" class="link-group">
      <h3 :id="tip.id">{{ tip.title }}</h3>
      <p>{{ tip.failure }}</p>
      <p>{{ tip.tryThis }}</p>
    </section>
    <section class="link-group">
      <h3>Further reading</h3>
      <ul>
        <li v-for="link in furtherReading" :key="link.url">
          <a :href="link.url" rel="noreferrer">{{ link.label }}</a>
          <Checked :date="link.checkedOn" />
        </li>
      </ul>
    </section>
  </Chapter>
</template>
