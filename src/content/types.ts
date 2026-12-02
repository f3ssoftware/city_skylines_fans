export type GameId = 'skylines'

export type ModPurpose = 'traffic' | 'graphics' | 'gameplay'

export type CheatKind = 'built-in' | 'command' | 'mod'

export interface Edition {
  id: 'base'
  name: string
  game: GameId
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

export const games: GameId[] = ['skylines']

export const gameName: Record<GameId, string> = {
  skylines: 'Cities: Skylines',
}

export const purposes: ModPurpose[] = ['traffic', 'graphics', 'gameplay']

export const cheatKinds: CheatKind[] = ['built-in', 'command', 'mod']

