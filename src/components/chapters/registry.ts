import type { Component } from 'vue'
import { chapters, type BodyChapterId, type ChapterMeta } from '../../content/chapters'
import Cheats from './Cheats.vue'
import CitySystems from './CitySystems.vue'
import Colophon from './Colophon.vue'
import Download from './Download.vue'
import Editions from './Editions.vue'
import FirstHour from './FirstHour.vue'
import Mods from './Mods.vue'
import Tips from './Tips.vue'
import WhatItIs from './WhatItIs.vue'

const views = {
  'what-it-is': WhatItIs,
  'first-hour': FirstHour,
  'how-a-city-works': CitySystems,
  editions: Editions,
  download: Download,
  mods: Mods,
  cheats: Cheats,
  tips: Tips,
  colophon: Colophon,
} satisfies Record<BodyChapterId, Component>

export type ChapterView = Extract<ChapterMeta, { id: BodyChapterId }> & {
  view: Component
}

export const chapterViews: ChapterView[] = chapters.flatMap((chapter) => {
  if (!isBodyChapter(chapter)) return []
  return [{ ...chapter, view: views[chapter.id] }]
})

export const firstChapterId = chapterViews[0]?.id ?? 'what-it-is'

function isBodyChapter(
  chapter: ChapterMeta,
): chapter is ChapterMeta & { id: BodyChapterId } {
  return chapter.id !== 'cover'
}
