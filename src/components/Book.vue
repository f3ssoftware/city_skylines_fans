<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import Chapter from './Chapter.vue'
import Cover from './Cover.vue'
import ProgressBar from './ProgressBar.vue'
import TableOfContents from './TableOfContents.vue'
import { chapterViews, firstChapterId } from './chapters/registry'

const { t } = useI18n()
</script>

<template>
  <div class="page">
    <ProgressBar />
    <a class="skip" :href="`#${firstChapterId}`">{{ t('nav.skip') }}</a>
    <div class="book">
      <Cover />
      <TableOfContents />
      <main>
        <Chapter v-for="chapter in chapterViews" :id="chapter.id" :key="chapter.id">
          <component :is="chapter.view" />
        </Chapter>
      </main>
    </div>
  </div>
</template>
