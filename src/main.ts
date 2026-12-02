import { ViteSSG } from 'vite-ssg/single-page'
import App from './App.vue'
import './styles/book.css'

export const createApp = ViteSSG(App)
