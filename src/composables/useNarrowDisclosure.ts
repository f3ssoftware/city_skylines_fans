import { onBeforeUnmount, onMounted, type Ref } from 'vue'

export function useNarrowDisclosure(details: Ref<HTMLDetailsElement | null>, query: string) {
  let media: MediaQueryList | undefined

  function sync() {
    if (!details.value || !media) return
    if (media.matches) details.value.removeAttribute('open')
    else details.value.setAttribute('open', '')
  }

  function closeIfNarrow() {
    if (window.matchMedia(query).matches) details.value?.removeAttribute('open')
  }

  onMounted(() => {
    media = window.matchMedia(query)
    sync()
    media.addEventListener('change', sync)
  })

  onBeforeUnmount(() => media?.removeEventListener('change', sync))

  return { closeIfNarrow }
}
