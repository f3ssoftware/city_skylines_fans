<script setup lang="ts">
import { ref } from 'vue'
import { chapters } from '../content/chapters'
import { useCurrentChapter } from '../composables/useCurrentChapter'

const { currentId } = useCurrentChapter()
const disclosure = ref<HTMLDetailsElement | null>(null)

function onSelect() {
  if (window.matchMedia('(max-width: 959px)').matches) {
    disclosure.value?.removeAttribute('open')
  }
}

function pad(order: number) {
  return String(order).padStart(2, '0')
}
</script>

<template>
  <details ref="disclosure" class="toc" open>
    <summary>Contents</summary>
    <div class="toc-panel">
      <p class="toc-label">Contents</p>
      <nav aria-label="Table of contents">
        <ol>
          <li v-for="chapter in chapters" :key="chapter.id">
            <a
              :href="`#${chapter.id}`"
              :aria-current="currentId === chapter.id ? 'location' : undefined"
              @click="onSelect"
            >
              <span class="toc-index">{{ pad(chapter.order) }}</span>
              <span>{{ chapter.title }}</span>
            </a>
          </li>
        </ol>
      </nav>
    </div>
  </details>
</template>
