export interface Tip {
  id: string
  title: string
  failure: string
  tryThis: string
}

export interface FurtherReading {
  label: string
  url: string
  checkedOn: string
}

export const tips: Tip[] = [
  {
    id: 'budget',
    title: 'Budget',
    failure:
      'The city runs out of money when the services you placed cost more each month than taxes bring in.',
    tryThis:
      'Pause new construction and look for a service that is larger than the number of people who use it.',
  },
  {
    id: 'traffic',
    title: 'Traffic',
    failure:
      'Jams pile up where too many trips are forced through one junction.',
    tryThis:
      'Give that traffic a second route, instead of widening the same road again.',
  },
  {
    id: 'services',
    title: 'Services',
    failure:
      'Houses complain when power, water, or a nearby service does not reach them.',
    tryThis:
      'Follow the unhappy buildings back to the gap in coverage and extend the service across it.',
  },
]

export const furtherReading: FurtherReading[] = [
  {
    label: 'Cities: Skylines wiki',
    url: 'https://skylines.paradoxwikis.com/Cities:_Skylines',
    checkedOn: '2026-12-01',
  },
  {
    label: 'Cities: Skylines II wiki',
    url: 'https://cs2.paradoxwikis.com/Cities:_Skylines_II',
    checkedOn: '2026-12-01',
  },
  {
    label: 'Cities: Skylines patch notes',
    url: 'https://store.steampowered.com/news/app/255710',
    checkedOn: '2026-12-01',
  },
  {
    label: 'Cities: Skylines II patch notes',
    url: 'https://store.steampowered.com/news/app/949230',
    checkedOn: '2026-12-01',
  },
]
