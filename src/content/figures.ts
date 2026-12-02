const shot = (id: string) =>
  `https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/255710/ss_${id}.1920x1080.jpg`

export const figureSourceUrl = 'https://store.steampowered.com/app/255710/Cities_Skylines/'

export const figures = {
  shore: shot('0754001c88ad4dbfff92faf9a97e8d87cf3f8840'),
  skyline: shot('013b26f27484941d4edbd406f8df5b5238f120df'),
  walkway: shot('e90299bea1faee761c11c5242c4e6e89f3ef7fb9'),
  young: shot('7d54fe076aabfd4fbe465517a4f1a4426e9cb367'),
  bus: shot('79130723c29cdd89f6169514bc4aad03aa58e823'),
  routes: shot('39f74526167020dfae4156945f24e7e49d5eedf8'),
  roads: shot('e0f842c9327df9defabf120b6c59e1ba42f54a75'),
  station: shot('a4ebf2b3ad46e620d99fa471708d68b28ea4d7d1'),
  traffic: shot('13bf6dcdc9f4e383f885752fbe9114ddb4dfd729'),
  nightRoad: shot('b5a4b72062b8c4ad677b242963e88c2e624cb1f9'),
} as const

export type FigureId = keyof typeof figures
