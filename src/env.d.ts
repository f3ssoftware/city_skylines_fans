/// <reference types="vite/client" />

import type { Messages } from './i18n/schema'

declare module 'vue-i18n' {
  export interface DefineLocaleMessage extends Messages {}
}

declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<object, object, unknown>
  export default component
}
