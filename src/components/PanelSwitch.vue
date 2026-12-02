<script setup lang="ts">
import { onMounted, ref, useId } from 'vue'
import type { PanelItem } from '../composables/usePanelItems'

const props = defineProps<{
  label: string
  items: readonly PanelItem[]
}>()

const uid = useId()
const active = ref(props.items[0]?.id ?? '')
const live = ref(false)
const tabs = ref<HTMLButtonElement[]>([])

onMounted(() => {
  live.value = true
})

function select(id: string) {
  active.value = id
}

function tabId(id: string) {
  return `${uid}-tab-${id}`
}

function panelId(id: string) {
  return `${uid}-${id}`
}

function onKeydown(event: KeyboardEvent) {
  const forward = event.key === 'ArrowRight' || event.key === 'ArrowDown'
  const backward = event.key === 'ArrowLeft' || event.key === 'ArrowUp'
  if (!forward && !backward) return
  if (props.items.length === 0) return

  event.preventDefault()
  const index = props.items.findIndex((item) => item.id === active.value)
  const delta = forward ? 1 : -1
  const next = props.items[(index + delta + props.items.length) % props.items.length]
  if (!next) return
  active.value = next.id
  tabs.value[props.items.findIndex((item) => item.id === next.id)]?.focus()
}
</script>

<template>
  <div class="switcher" :data-live="live ? 'true' : undefined">
    <div class="switcher-tabs" role="tablist" :aria-label="label" @keydown="onKeydown">
      <button
        v-for="item in items"
        :key="item.id"
        :id="tabId(item.id)"
        ref="tabs"
        type="button"
        role="tab"
        :aria-selected="active === item.id"
        :aria-controls="panelId(item.id)"
        :tabindex="active === item.id ? 0 : -1"
        @click="select(item.id)"
      >
        {{ item.title }}
      </button>
    </div>
    <div
      v-for="item in items"
      :id="panelId(item.id)"
      :key="item.id"
      role="tabpanel"
      class="switcher-panel"
      :class="{ 'is-active': active === item.id }"
      :aria-labelledby="tabId(item.id)"
      :hidden="live && active !== item.id"
    >
      <slot :name="item.id" />
    </div>
  </div>
</template>
