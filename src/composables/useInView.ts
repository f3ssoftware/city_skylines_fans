import { onBeforeUnmount, onMounted, ref, type Ref } from 'vue'

export function useInView(target: Ref<HTMLElement | null>, threshold = 0.18) {
  const seen = ref(false)
  let observer: IntersectionObserver | undefined

  onMounted(() => {
    const element = target.value
    if (!element) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      seen.value = true
      return
    }

    observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        seen.value = true
        observer?.disconnect()
      },
      { threshold },
    )
    observer.observe(element)
  })

  onBeforeUnmount(() => observer?.disconnect())

  return seen
}
