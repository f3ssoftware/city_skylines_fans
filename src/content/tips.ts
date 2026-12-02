export const tipIds = ['budget', 'traffic', 'services'] as const

export type TipId = (typeof tipIds)[number]

export const furtherReading = [
  {
    id: 'wiki' as const,
    url: 'https://skylines.paradoxwikis.com/Cities:_Skylines',
    checkedOn: '2026-12-01',
  },
  {
    id: 'patches' as const,
    url: 'https://store.steampowered.com/news/app/255710',
    checkedOn: '2026-12-01',
  },
]
