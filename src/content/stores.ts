import type { StoreLink } from './types'

export const buyerNotes = [
  'On PC you can add mods, fan-made changes that load with your city. On a console you play the edition that platform sells, and the Workshop is not part of that edition.',
  'The Workshop is Steam’s library of mods for Cities: Skylines on PC. You subscribe to a mod there and it becomes available in the game. Mods for Cities: Skylines II live on Paradox Mods, Paradox’s own site, rather than on the Steam Workshop.',
]

export const opinion =
  'If you only buy one thing first, buy Cities: Skylines (2015) on PC. It is the mature game, it is where the Workshop is, and it is the calmer place to learn. Choose Cities: Skylines II when you want the newer simulation and you are playing on Windows.'

export const stores: StoreLink[] = [
  {
    game: 'skylines',
    platform: 'PC',
    seller: 'Steam',
    url: 'https://store.steampowered.com/app/255710/Cities_Skylines/',
    checkedOn: '2026-12-01',
  },
  {
    game: 'skylines',
    platform: 'PC',
    seller: 'Paradox',
    url: 'https://www.paradoxinteractive.com/games/cities-skylines/buy',
    checkedOn: '2026-12-01',
  },
  {
    game: 'skylines-2',
    platform: 'Windows',
    seller: 'Steam',
    url: 'https://store.steampowered.com/app/949230/Cities_Skylines_II/',
    checkedOn: '2026-12-01',
  },
  {
    game: 'skylines-2',
    platform: 'Windows',
    seller: 'Paradox',
    url: 'https://www.paradoxinteractive.com/games/cities-skylines-ii/buy',
    checkedOn: '2026-12-01',
  },
]
