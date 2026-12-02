const dateLocales: Record<string, string> = {
  en: 'en-GB',
  pt: 'pt-BR',
  es: 'es',
  fr: 'fr',
}

export function formatChecked(iso: string, locale = 'en'): string {
  const [year, month, day] = iso.split('-').map(Number)
  return new Intl.DateTimeFormat(dateLocales[locale] ?? 'en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(year, month - 1, day)))
}
