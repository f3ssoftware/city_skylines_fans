<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import GameFigure from './GameFigure.vue'

const { t } = useI18n()
</script>

<template>
  <header id="cover" class="cover">
    <p class="kicker">{{ t('cover.kicker') }}</p>
    <h1>Cities: Skylines</h1>
    <div class="skyline" aria-hidden="true">
      <span /><span /><span /><span /><span /><span /><span />
    </div>
    <p class="credit-line">{{ t('cover.credit') }}</p>
    <p class="disclaimer">{{ t('cover.disclaimer') }}</p>
    <p class="lede">{{ t('cover.lede') }}</p>
    <GameFigure id="shore" eager />
  </header>
</template>
