import type { Edition } from './types'

export const intro =
  'Each entry is an official edition or expansion. This book describes it. You buy it on the store page. Major expansions are added here after their store page is checked. Prices are left off on purpose.'

export const editions: Edition[] = [
  {
    name: 'Cities: Skylines',
    game: 'skylines',
    summary:
      'The base game: an empty map, roads, zones, services, a budget, and traffic.',
    audience: 'A newcomer buying the 2015 game.',
    storeUrl: 'https://store.steampowered.com/app/255710/Cities_Skylines/',
    checkedOn: '2026-12-01',
  },
  {
    name: 'Cities: Skylines II',
    game: 'skylines-2',
    summary: 'The sequel’s base game, sold for Windows.',
    audience: 'A player who wants the 2023 game and has a Windows PC.',
    storeUrl: 'https://store.steampowered.com/app/949230/Cities_Skylines_II/',
    checkedOn: '2026-12-01',
  },
]
