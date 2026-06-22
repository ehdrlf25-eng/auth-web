const ACCESS_KEY = 'accessToken'
const REFRESH_KEY = 'refreshToken'

/**
 * 로그인 응답 JWT를 localStorage에 저장한다.
 * @param {{ accessToken: string, refreshToken: string }} tokens - 토큰 쌍
 * @returns {void}
 */
export function saveTokens({ accessToken, refreshToken }) {
  localStorage.setItem(ACCESS_KEY, accessToken)
  localStorage.setItem(REFRESH_KEY, refreshToken)
}

/**
 * 저장된 Access 토큰을 반환한다.
 * @returns {string|null} JWT 또는 null
 */
export function getAccessToken() {
  return localStorage.getItem(ACCESS_KEY)
}

/**
 * 저장된 Refresh 토큰을 반환한다.
 * @returns {string|null} JWT 또는 null
 */
export function getRefreshToken() {
  return localStorage.getItem(REFRESH_KEY)
}

/**
 * localStorage에서 인증 토큰을 모두 제거한다.
 * @returns {void}
 */
export function clearTokens() {
  localStorage.removeItem(ACCESS_KEY)
  localStorage.removeItem(REFRESH_KEY)
}

/**
 * Access 토큰 존재 여부로 로그인 상태를 판별한다.
 * @returns {boolean} 로그인 상태이면 true
 */
export function isLoggedIn() {
  return Boolean(getAccessToken())
}
