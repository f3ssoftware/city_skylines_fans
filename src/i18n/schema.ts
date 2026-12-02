export const locales = ['en', 'pt', 'es', 'fr'] as const

export type Locale = (typeof locales)[number]

export interface TextBlock {
  title: string
  text: string
}

export interface TipBlock {
  title: string
  failure: string
  tryThis: string
}

export interface Messages {
  meta: { title: string; description: string }
  cover: { kicker: string; credit: string; disclaimer: string; lede: string }
  nav: { contents: string; skip: string; progress: string }
  ui: {
    chapter: string
    checked: string
    opinion: string
    storePage: string
    modPage: string
    furtherReading: string
    editionDated: string
  }
  chapters: {
    cover: string
    whatItIs: string
    firstHour: string
    howACityWorks: string
    editions: string
    download: string
    mods: string
    cheats: string
    tips: string
    colophon: string
  }
  whatItIs: { p0: string; p1: string; p2: string; p3: string; p4: string }
  firstHour: {
    label: string
    intro: string
    steps: Record<'start' | 'roads' | 'zones' | 'services' | 'arrival' | 'steady', TextBlock>
  }
  systems: {
    label: string
    intro: string
    items: Record<'roads' | 'zones' | 'services' | 'budget' | 'traffic', TextBlock>
  }
  editions: { intro: string; base: { summary: string; audience: string } }
  download: { n0: string; n1: string; opinion: string }
  mods: {
    label: string
    p0: string
    p1: string
    howTo: string
    s0: string
    s1: string
    s2: string
    empty: string
    purposes: { traffic: string; graphics: string; gameplay: string }
  }
  cheats: {
    label: string
    warning: string
    commandWarning: string
    empty: string
    modNote: string
    saveNote: string
    kinds: { builtIn: string; command: string; mod: string }
  }
  tips: {
    label: string
    budget: TipBlock
    traffic: TipBlock
    services: TipBlock
  }
  reading: { wiki: string; patches: string }
  figures: {
    credit: string
    shore: string
    skyline: string
    walkway: string
    young: string
    bus: string
    routes: string
    roads: string
    station: string
    traffic: string
    nightRoad: string
  }
  colophon: { disclaimer: string; imageRule: string; imageCredit: string }
}
