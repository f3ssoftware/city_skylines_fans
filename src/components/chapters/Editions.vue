<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import CheckedOn from '../CheckedOn.vue'
import OutboundLink from '../OutboundLink.vue'
import { editions } from '../../content/editions'
import { gameName } from '../../content/types'

const { t } = useI18n()
</script>

<template>
  <p>{{ t('editions.intro') }}</p>
  <article v-for="edition in editions" :key="edition.id" class="entry">
    <h3>{{ edition.name }}</h3>
    <p class="entry-meta">{{ gameName[edition.game] }}</p>
    <p>{{ t(`editions.${edition.id}.summary`) }}</p>
    <p>{{ t(`editions.${edition.id}.audience`) }}</p>
    <p>
      <OutboundLink :href="edition.storeUrl">{{ t('ui.storePage') }}</OutboundLink>
    </p>
    <CheckedOn :date="edition.checkedOn" />
  </article>
</template>
