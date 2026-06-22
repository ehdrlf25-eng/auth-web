const LOCALE_KEY = 'appLocale'

/**
 * 저장된 UI 언어를 반환한다. 없으면 브라우저 언어 또는 ko.
 * @returns {'ko'|'en'}
 */
export function getStoredLocale() {
  const saved = localStorage.getItem(LOCALE_KEY)
  if (saved === 'ko' || saved === 'en') {
    return saved
  }
  const browser = navigator.language?.toLowerCase() ?? ''
  return browser.startsWith('en') ? 'en' : 'ko'
}

/**
 * UI 언어를 localStorage에 저장한다.
 * @param {'ko'|'en'} locale
 */
export function setStoredLocale(locale) {
  localStorage.setItem(LOCALE_KEY, locale)
}

/**
 * API Accept-Language 헤더 값으로 변환한다.
 * @param {'ko'|'en'} [locale] - 미지정 시 저장된 로케일
 * @returns {string} 예: ko-KR, en
 */
export function getAcceptLanguageHeader(locale = getStoredLocale()) {
  return locale === 'en' ? 'en' : 'ko-KR'
}
