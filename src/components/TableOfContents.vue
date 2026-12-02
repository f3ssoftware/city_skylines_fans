<script setup lang="ts">
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { chapters, padOrder } from '../content/chapters'
import { useCurrentChapter } from '../composables/useCurrentChapter'
import { useNarrowDisclosure } from '../composables/useNarrowDisclosure'

const { t } = useI18n()
const { currentId } = useCurrentChapter()
const disclosure = ref<HTMLDetailsElement | null>(null)
const { closeIfNarrow } = useNarrowDisclosure(disclosure, '(max-width: 959px)')
</script>

<template>
  <details ref="disclosure" class="toc" open>
    <summary>{{ t('nav.contents') }}</summary>
    <div class="toc-panel">
      <p class="toc-label">{{ t('nav.contents') }}</p>
      <nav :aria-label="t('nav.contents')">
        <ol>
          <li v-for="chapter in chapters" :key="chapter.id">
            <a
              :href="`#${chapter.id}`"
              :aria-current="currentId === chapter.id ? 'location' : undefined"
              @click="closeIfNarrow"
            >
              <span class="toc-index">{{ padOrder(chapter.order) }}</span>
              <span>{{ t(`chapters.${chapter.key}`) }}</span>
            </a>
          </li>
        </ol>
      </nav>
    </div>
  </details>
</template>
