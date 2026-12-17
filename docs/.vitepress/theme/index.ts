import DefaultTheme from 'vitepress/theme'
import Layout from './Layout.vue'
import CaulkHome from './components/CaulkHome.vue'
import './style.css'

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }: { app: import('vue').App }) {
    app.component('CaulkHome', CaulkHome)
  },
}
