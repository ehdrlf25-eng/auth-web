import { createI18n } from 'vue-i18n'
import en from '../locales/en.json'
import ko from '../locales/ko.json'
import { getStoredLocale, setStoredLocale } from '../utils/locale'

const i18n = createI18n({
  legacy: false,
  locale: getStoredLocale(),
  fallbackLocale: 'ko',
  messages: { ko, en },
})

/**
 * UI 언어를 변경하고 localStorage에 저장한다.
 * @param {'ko'|'en'} locale - 언어 코드
 */
export function setAppLocale(locale) {
  i18n.global.locale.value = locale
  setStoredLocale(locale)
  document.documentElement.lang = locale
}

document.documentElement.lang = getStoredLocale()

export default i18n
