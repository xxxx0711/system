
import { createI18n } from 'vue-i18n'
import zhCN from '../lang/locales/zh.json'
import enUS from '../lang/locales/en.json'

const stored = localStorage.getItem('locale')
const browser = navigator.language?.startsWith('zh') ? 'zh-CN' : 'en-US'
const locale = stored || browser

const i18n = createI18n({
  legacy: false,
  locale,
  fallbackLocale: 'en-US',
  messages: { 'zh-CN': zhCN, 'en-US': enUS }
})

export default i18n
