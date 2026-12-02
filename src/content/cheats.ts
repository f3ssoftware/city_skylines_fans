import type { CheatEntry, CheatKind, GameId } from './types'

export const cheats: CheatEntry[] = []

export function cheatsFor(kind: CheatKind, game: GameId) {
  return cheats.filter((cheat) => cheat.kind === kind && cheat.game === game)
}
