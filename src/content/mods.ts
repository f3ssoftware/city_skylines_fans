import type { ModEntry, ModPurpose } from './types'

export const platforms = [
  {
    game: 'skylines' as const,
    name: 'Steam Workshop',
    url: 'https://steamcommunity.com/app/255710/workshop/',
    checkedOn: '2026-12-01',
  },
]

export const mods: ModEntry[] = []

export function modsFor(purpose: ModPurpose) {
  return mods.filter((mod) => mod.purpose === purpose)
}
