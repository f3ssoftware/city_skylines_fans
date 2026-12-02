import { computed } from 'vue'

export interface PanelItem<Id extends string = string> {
  id: Id
  title: string
}

export function usePanelItems<Id extends string>(
  ids: readonly Id[],
  titleFor: (id: Id) => string,
) {
  return computed(() => ids.map((id) => ({ id, title: titleFor(id) })))
}
