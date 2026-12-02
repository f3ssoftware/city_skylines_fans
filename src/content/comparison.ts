import { editionCheckedOn } from './format'

export interface ComparisonRow {
  topic: string
  skylines: string
  skylines2: string
}

export const checkedOn = editionCheckedOn

export const rows: ComparisonRow[] = [
  {
    topic: 'Fantasy',
    skylines:
      'Raise a city on an empty map. Roads, zones, services, and traffic are the whole toy.',
    skylines2:
      'The same fantasy in a newer simulation: a larger city and a living economy.',
  },
  {
    topic: 'Platforms',
    skylines:
      'PC, on Steam and on Paradox’s store. Console links are added to the download chapter after a store page is checked.',
    skylines2:
      'Windows, on Steam and on Paradox’s store. Console links stay out of this edition until a checked store page is the way to buy that version.',
  },
  {
    topic: 'Mod support',
    skylines: 'Steam Workshop.',
    skylines2: 'Paradox Mods.',
  },
  {
    topic: 'Who should start here',
    skylines: 'A newcomer, on PC.',
    skylines2:
      'A returning player who wants the newer simulation and is playing on Windows.',
  },
  {
    topic: 'Reputation',
    skylines:
      'The mature, heavily modded city builder. Players still treat it as the finished game of the series.',
    skylines2:
      'The sequel, sold for Windows since 24 October 2023. On 1 December 2026, its Steam page showed Very Positive recent reviews and Mixed overall English reviews.',
  },
]

export const credit =
  'The Steam page for Cities: Skylines II credits Colossal Order and Iceflake Studios. Paradox Interactive publishes both games. The cover of this book names Colossal Order, the studio that made Cities: Skylines and began the sequel.'
