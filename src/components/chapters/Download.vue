<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import CheckedOn from '../CheckedOn.vue'
import OutboundLink from '../OutboundLink.vue'
import { stores } from '../../content/stores'

const { t } = useI18n()
</script>

<template>
  <p>{{ t('download.n0') }}</p>
  <p>{{ t('download.n1') }}</p>
  <aside class="opinion">
    <p class="opinion-label">{{ t('ui.opinion') }}</p>
    <p>{{ t('download.opinion') }}</p>
  </aside>
  <ul>
    <li v-for="link in stores" :key="link.url">
      <OutboundLink :href="link.url">{{ link.seller }}</OutboundLink>
      <span class="entry-meta">{{ link.platform }}</span>
      <CheckedOn :date="link.checkedOn" />
    </li>
  </ul>
</template>
