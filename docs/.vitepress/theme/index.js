import DefaultTheme from 'vitepress/theme-without-fonts'
import { onContentUpdated } from 'vitepress'
import { onMounted, onUnmounted } from 'vue'
import { markPastDates } from './dates.js'
import './style.css'

export default {
  extends: DefaultTheme,
  setup() {
    let timer
    onContentUpdated(markPastDates)
    onMounted(() => {
      markPastDates()
      timer = setInterval(markPastDates, 60000)
      window.addEventListener('pageshow', markPastDates)
    })
    onUnmounted(() => {
      clearInterval(timer)
      window.removeEventListener('pageshow', markPastDates)
    })
  }
}
