import i18n from '../i18n'
import { clearTokens } from './token'

let handling = false

/**
 * 인증 만료 시 알림을 표시하고 로그인 화면으로 이동한다. 동시 다발 401은 한 번만 처리한다.
 * @returns {Promise<void>}
 */
export async function handleSessionExpired() {
  if (handling) {
    return
  }
  handling = true

  clearTokens()
  alert(i18n.global.t('error.sessionExpired'))

  const { default: router } = await import('../router')
  if (router.currentRoute.value.name !== 'login') {
    await router.push({ name: 'login', query: { expired: '1' } })
  }

  handling = false
}

/**
 * 로그인 시도 요청인지 판별한다. 로그인 실패 401은 세션 만료로 처리하지 않는다.
 * @param {import('axios').InternalAxiosRequestConfig|undefined} config - Axios 요청 설정
 * @returns {boolean}
 */
export function isLoginRequest(config) {
  const url = config?.url || ''
  return url.includes('/api/auth/login')
}
