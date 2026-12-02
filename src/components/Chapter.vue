<script setup lang="ts">
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { chapters, padOrder, type BodyChapterId } from '../content/chapters'
import { useInView } from '../composables/useInView'

const props = defineProps<{ id: BodyChapterId }>()

const { t } = useI18n()
const root = ref<HTMLElement | null>(null)
const seen = useInView(root)

const chapter = computed(() => {
  const found = chapters.find((item) => item.id === props.id)
  if (!found) throw new Error(`Unknown chapter: ${props.id}`)
  return found
})
</script>

<template>
  <section :id="id" ref="root" class="chapter" :class="{ 'is-in': seen }">
    <p class="kicker">{{ t('ui.chapter', { n: padOrder(chapter.order) }) }}</p>
    <h2>{{ t(`chapters.${chapter.key}`) }}</h2>
    <div class="chapter-body">
      <slot />
    </div>
  </section>
</template>
