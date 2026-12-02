export const stepIds = ['start', 'roads', 'zones', 'services', 'arrival', 'steady'] as const

export type StepId = (typeof stepIds)[number]
