export interface ChapterMeta {
  id: string
  title: string
  order: number
}

export const chapters: ChapterMeta[] = [
  { id: 'cover', title: 'Cover and table of contents', order: 1 },
  { id: 'what-it-is', title: 'What Cities: Skylines is', order: 2 },
  { id: 'first-hour', title: 'Your first hour', order: 3 },
  { id: 'the-two-games', title: 'The two games, compared', order: 4 },
  { id: 'editions', title: 'Editions and expansions', order: 5 },
  { id: 'download', title: 'Download and store links', order: 6 },
  { id: 'mods', title: 'Mods', order: 7 },
  { id: 'cheats', title: 'Cheats and commands', order: 8 },
  { id: 'tips', title: 'Tips when a city starts to fail', order: 9 },
  { id: 'colophon', title: 'Colophon', order: 10 },
]
