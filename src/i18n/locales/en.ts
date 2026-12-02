import type { Messages } from '../schema'

const en: Messages = {
  meta: {
    title: 'Cities: Skylines',
    description:
      'A fan-made guide to Cities: Skylines (2015): what the game is, where to buy it, and where mods and cheats live.',
  },
  cover: {
    kicker: 'A fan-made guide',
    credit: 'Developed by Colossal Order. Published by Paradox Interactive.',
    disclaimer:
      'A fan-made guide. This site is not affiliated with Colossal Order or Paradox Interactive.',
    lede: 'A guide for a first encounter with the game, and a reference for players.',
  },
  nav: {
    contents: 'Contents',
    skip: 'Skip to the first chapter',
    progress: 'Reading progress',
  },
  ui: {
    chapter: 'Chapter {n}',
    checked: 'Checked {date}',
    opinion: 'Opinion',
    storePage: 'Store page',
    modPage: 'Mod page',
    furtherReading: 'Further reading',
    editionDated: 'This edition of the book is dated {date}.',
  },
  chapters: {
    cover: 'Cover and table of contents',
    whatItIs: 'What Cities: Skylines is',
    firstHour: 'Your first hour',
    howACityWorks: 'How a city works',
    editions: 'Editions and expansions',
    download: 'Download and store links',
    mods: 'Mods',
    cheats: 'Cheats and commands',
    tips: 'Tips when a city starts to fail',
    colophon: 'Colophon',
  },
  whatItIs: {
    p0: 'Cities: Skylines (2015) is a city builder. You decide what gets built, how people move, and whether the city can pay for itself. A zone is the kind of building you allow on a plot: homes, shops, or workplaces. A service is something the city runs for its people, such as power, water, a school, or a fire station. The budget is the money coming in and the money you spend.',
    p1: 'You start with land. You lay roads, zone homes and jobs, keep people moving, and watch a skyline appear. That is the fantasy of the game.',
    p2: 'What you do in the first hour is place roads and paint zones. The first evening can feel gentle. Under that, it is a deep simulation, and it asks for time, patience, and an interest in how systems fit together.',
    p3: 'Players stay for the traffic, the mods, the look of a city that is clearly theirs, and the long habit of adding one more district. Traffic is the puzzle of how people and goods move on the roads you built. A mod is a fan-made addition, such as a new road, a building, or a tool. An expansion is an official add-on that brings a new set of systems. On PC, the Workshop is Steam’s library of those mods.',
    p4: 'This book stays with that game: how a city works, where to buy it, and the mods and commands players look up.',
  },
  firstHour: {
    label: 'First hour',
    intro:
      'This walkthrough is Cities: Skylines (2015). Choose a step. They run in the order of the first hour.',
    steps: {
      start: {
        title: 'Start',
        text: 'You start a city on an empty map. The map is the land the city will occupy, and nothing is built there yet.',
      },
      roads: {
        title: 'Roads',
        text: 'You place a road. A road is the line that buildings face and that people and goods travel along.',
      },
      zones: {
        title: 'Zones',
        text: 'You zone homes and jobs beside that road. A zone is the kind of building you allow on a plot, so houses can grow on one stretch and workplaces on another.',
      },
      services: {
        title: 'Services',
        text: 'You add the first services. A service is something the city provides and pays for. Power and water come first, because buildings sit empty without them.',
      },
      arrival: {
        title: 'Arrival',
        text: 'You watch people arrive and traffic begin. Traffic is those residents and deliveries using the roads you placed.',
      },
      steady: {
        title: 'Steady',
        text: 'You are doing well at the end of that hour when households have moved in, the budget — the city’s income and spending — is still standing, and the roads are busy rather than jammed solid. You can pause there and choose where the next district goes.',
      },
    },
  },
  systems: {
    label: 'City systems',
    intro:
      'Cities: Skylines (2015) turns on five systems you touch in a normal evening. Choose one. The note says what you do with it.',
    items: {
      roads: {
        title: 'Roads',
        text: 'You draw the roads first. A road is the line buildings face and the path people and goods travel. A short road with a junction is enough to start. Later roads decide whether the city feels easy to cross or jammed.',
      },
      zones: {
        title: 'Zones',
        text: 'A zone is the kind of building you allow on a plot: homes, shops, or workplaces. You paint zones along the road, and the buildings grow by themselves when people want them. You do not place each house.',
      },
      services: {
        title: 'Services',
        text: 'A service is something the city provides, such as power, water, a school, or a fire station. You place the building and pay for it. If the coverage stops short of a neighborhood, those buildings complain.',
      },
      budget: {
        title: 'Budget',
        text: 'The budget is the money coming in and the money going out. Taxes arrive from the zones you painted. Services spend that money every month. A city that builds services faster than it gains households runs out of cash.',
      },
      traffic: {
        title: 'Traffic',
        text: 'Traffic is the puzzle of how people and goods move on the roads you built. A jam means too many trips share one junction. You answer it with another route, a different road, or zones that do not all feed the same crossing.',
      },
    },
  },
  editions: {
    intro:
      'Each entry is an official edition or expansion of Cities: Skylines. This book describes it. You buy it on the store page. Major expansions are added here after their store page is checked. Prices are left off on purpose.',
    base: {
      summary:
        'The base game from 2015: an empty map, roads, zones, services, a budget, and traffic.',
      audience: 'A newcomer buying the game.',
    },
  },
  download: {
    n0: 'On PC you can add mods, fan-made changes that load with your city. On a console you play the edition that platform sells, and the Workshop is not part of that edition.',
    n1: 'The Workshop is Steam’s library of mods for Cities: Skylines on PC. You subscribe to a mod there and it becomes available in the game.',
    opinion:
      'Buy the PC edition if you want the Workshop. That is the version players keep adding to for years. A console edition is the published game on that platform, without that library.',
  },
  mods: {
    label: 'Mod purposes',
    p0: 'A mod is a fan-made change to Cities: Skylines: an extra road, a building, a map tool, or a shift in how the simulation behaves. This chapter is a short list for one sitting. The Workshop page is the full library.',
    p1: 'Mods for this game live on the Steam Workshop.',
    howTo: 'How to install a mod',
    s0: 'Open the Steam Workshop for Cities: Skylines and subscribe to the mod.',
    s1: 'Launch the game and enable the mod.',
    s2: 'If those screens have moved, the Workshop page linked above is the guide.',
    empty: 'This edition has no pick yet.',
    purposes: { traffic: 'Traffic', graphics: 'Graphics', gameplay: 'Gameplay' },
  },
  cheats: {
    label: 'Cheats and commands',
    warning:
      'Commands and cheat mods can affect achievements and saves. Read that note on every entry before you use one.',
    commandWarning:
      'The entries in this group quote commands a player types. They can affect achievements and saves.',
    empty: 'Cities: Skylines has no entries in this group yet.',
    modNote:
      'Mods that change money, unlocks, or the simulation are listed in the mods chapter once a pick is checked. Until then, this group stays empty.',
    saveNote: 'This can affect achievements and saves.',
    kinds: {
      builtIn: 'Built-in options and milestones',
      command: 'Developer and console commands',
      mod: 'Mods',
    },
  },
  tips: {
    label: 'When a city starts to fail',
    budget: {
      title: 'Budget',
      failure:
        'The city runs out of money when the services you placed cost more each month than taxes bring in.',
      tryThis:
        'Pause new construction and look for a service that is larger than the number of people who use it.',
    },
    traffic: {
      title: 'Traffic',
      failure: 'Jams pile up where too many trips are forced through one junction.',
      tryThis: 'Give that traffic a second route, instead of widening the same road again.',
    },
    services: {
      title: 'Services',
      failure: 'Houses complain when power, water, or a nearby service does not reach them.',
      tryThis:
        'Follow the unhappy buildings back to the gap in coverage and extend the service across it.',
    },
  },
  reading: {
    wiki: 'Cities: Skylines wiki',
    patches: 'Cities: Skylines patch notes',
  },
  figures: {
    credit: 'Official store screenshot. Colossal Order / Paradox Interactive.',
    shore: 'Houses and trees in the foreground, and a downtown skyline across the water.',
    skyline: 'Lit towers along a waterfront street at night.',
    walkway: 'A raised path through trees, between mid-rise buildings.',
    young: 'A young city of low buildings, dirt roads, and trees.',
    bus: 'A bus and cars at a stop on a wide road.',
    routes: 'The city map with colored route lines drawn over the streets.',
    roads: 'Highways, a roundabout, and city blocks seen from above.',
    station: 'A train station with a red train, buses, and footbridges.',
    traffic: 'The traffic view, with roads shaded from green through yellow to red.',
    nightRoad: 'Cars on an elevated road at night, with lit towers behind them.',
  },
  colophon: {
    disclaimer:
      'This site is fan-made. It is not affiliated with, endorsed by, or speaking for Colossal Order or Paradox Interactive.',
    imageRule:
      'Images in this book are limited to screenshots the project owns, press assets used within their terms, or links to official pages.',
    imageCredit: 'The pictures in this edition are official store screenshots of Cities: Skylines.',
  },
}

export default en
