import type { Messages } from '../i18n/schema'

export const chapters = [
  { id: 'cover', key: 'cover', order: 1 },
  { id: 'what-it-is', key: 'whatItIs', order: 2 },
  { id: 'first-hour', key: 'firstHour', order: 3 },
  { id: 'how-a-city-works', key: 'howACityWorks', order: 4 },
  { id: 'editions', key: 'editions', order: 5 },
  { id: 'download', key: 'download', order: 6 },
  { id: 'mods', key: 'mods', order: 7 },
  { id: 'cheats', key: 'cheats', order: 8 },
  { id: 'tips', key: 'tips', order: 9 },
  { id: 'colophon', key: 'colophon', order: 10 },
] as const satisfies readonly {
  id: string
  key: keyof Messages['chapters']
  order: number
}[]

export type ChapterMeta = (typeof chapters)[number]
export type ChapterId = ChapterMeta['id']
export type BodyChapterId = Exclude<ChapterId, 'cover'>

export function padOrder(order: number) {
  return String(order).padStart(2, '0')
}

export function isChapterId(value: string): value is ChapterId {
  return chapters.some((chapter) => chapter.id === value)
}
