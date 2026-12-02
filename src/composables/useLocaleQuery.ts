import { onBeforeUnmount, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { locales, type Locale } from '../i18n/schema'

function readLang(): Locale {
  const value = new URLSearchParams(window.location.search).get('lang')?.toLowerCase()
  return locales.includes(value as Locale) ? (value as Locale) : 'en'
}

export function useLocaleQuery() {
  const { locale } = useI18n()

  function apply() {
    locale.value = readLang()
  }

  onMounted(() => {
    // After mount, so prerender and hydration both stay English.
    apply()
    window.addEventListener('popstate', apply)
  })

  onBeforeUnmount(() => {
    window.removeEventListener('popstate', apply)
  })
}
