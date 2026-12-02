import type { ModEntry } from './types'

export const intro = [
  'A mod is a fan-made change to the game: an extra road, a building, a map tool, or a shift in how the simulation behaves. This chapter is a short list for one sitting. The platform page is the full library.',
  'Cities: Skylines mods live on the Steam Workshop. Cities: Skylines II mods live on Paradox Mods.',
]

export const platforms = [
  {
    game: 'skylines' as const,
    name: 'Steam Workshop',
    url: 'https://steamcommunity.com/app/255710/workshop/',
    checkedOn: '2026-12-01',
  },
  {
    game: 'skylines-2' as const,
    name: 'Paradox Mods',
    url: 'https://mods.paradoxplaza.com/games/cities_skylines_2',
    checkedOn: '2026-12-01',
  },
]

export const installSteps = [
  'For Cities: Skylines on PC, open the Steam Workshop, subscribe to the mod, and enable it in the game.',
  'For Cities: Skylines II, open Paradox Mods, add the mod, and enable it in the game.',
  'If those screens have moved, the platform page linked above is the guide.',
]

export const emptyPurpose = 'This edition has no pick yet.'

export const mods: ModEntry[] = []
