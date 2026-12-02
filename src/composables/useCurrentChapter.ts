import { onBeforeUnmount, onMounted, ref } from 'vue'
import { chapters, isChapterId, type ChapterId } from '../content/chapters'

export function useCurrentChapter() {
  const currentId = ref<ChapterId>(chapters[0].id)
  let observer: IntersectionObserver | undefined

  onMounted(() => {
    const hash = window.location.hash.replace('#', '')
    if (isChapterId(hash)) currentId.value = hash

    const visible = new Map<string, IntersectionObserverEntry>()
    const sections = chapters
      .map((chapter) => document.getElementById(chapter.id))
      .filter((section): section is HTMLElement => section !== null)

    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.set(entry.target.id, entry)
          else visible.delete(entry.target.id)
        }

        const next = [...visible.values()].sort(
          (a, b) => a.boundingClientRect.top - b.boundingClientRect.top,
        )[0]

        if (next?.target.id && isChapterId(next.target.id)) currentId.value = next.target.id
      },
      { rootMargin: '-20% 0px -55% 0px', threshold: [0, 0.25, 0.5, 1] },
    )

    for (const section of sections) observer.observe(section)
  })

  onBeforeUnmount(() => observer?.disconnect())

  return { currentId }
}
