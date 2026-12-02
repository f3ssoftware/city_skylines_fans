export type GameId = 'skylines' | 'skylines-2'

export type ModPurpose = 'traffic' | 'graphics' | 'gameplay'

export type CheatKind = 'built-in' | 'command' | 'mod'

export interface Edition {
  name: string
  game: GameId
  summary: string
  audience: string
  storeUrl: string
  checkedOn: string
}

export interface StoreLink {
  game: GameId
  platform: string
  seller: string
  url: string
  checkedOn: string
}

export interface ModEntry {
  name: string
  game: GameId
  purpose: ModPurpose
  summary: string
  url: string
  checkedOn: string
}

export interface CheatEntry {
  name: string
  game: GameId
  platform: string
  kind: CheatKind
  entry: string
  effect: string
  checkedOn: string
}

export interface Figure {
  src: string
  alt: string
  credit: string
}

export const games: GameId[] = ['skylines', 'skylines-2']

export const gameName: Record<GameId, string> = {
  skylines: 'Cities: Skylines',
  'skylines-2': 'Cities: Skylines II',
}

export const purposes: ModPurpose[] = ['traffic', 'graphics', 'gameplay']

export const purposeLabel: Record<ModPurpose, string> = {
  traffic: 'Traffic',
  graphics: 'Graphics',
  gameplay: 'Gameplay',
}

export const cheatKinds: CheatKind[] = ['built-in', 'command', 'mod']

export const cheatKindLabel: Record<CheatKind, string> = {
  'built-in': 'Built-in options and milestones',
  command: 'Developer and console commands',
  mod: 'Mods',
}
