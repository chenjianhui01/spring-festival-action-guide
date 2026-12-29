import DefaultTheme from 'vitepress/theme-without-fonts'
import { onContentUpdated } from 'vitepress'
import { onMounted, onUnmounted } from 'vue'
import { markPastDates } from './dates.js'
import { setupChecks } from './checks.js'
import './style.css'

export default {
  extends: DefaultTheme,
  setup() {
    let timer
    function refresh() {
      markPastDates()
      setupChecks(document.querySelector('.vp-doc'), location.pathname)
    }
    onContentUpdated(refresh)
    onMounted(() => {
      refresh()
      timer = setInterval(markPastDates, 60000)
      window.addEventListener('pageshow', markPastDates)
    })
    onUnmounted(() => {
      clearInterval(timer)
      window.removeEventListener('pageshow', markPastDates)
    })
  }
}
