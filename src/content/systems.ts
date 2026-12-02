export const systemIds = ['roads', 'zones', 'services', 'budget', 'traffic'] as const

export type SystemId = (typeof systemIds)[number]
