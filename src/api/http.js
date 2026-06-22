import axios from 'axios'
import i18n from '../i18n'
import { clearTokens, getAccessToken } from '../utils/token'
import { getAcceptLanguageHeader } from '../utils/locale'
import { handleSessionExpired, isLoginRequest } from '../utils/sessionExpired'

const http = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '',
  headers: { 'Content-Type': 'application/json' },
})

/** 요청 전: JWT·Accept-Language 헤더 추가 */
http.interceptors.request.use((config) => {
  const token = getAccessToken()
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  config.headers['Accept-Language'] = getAcceptLanguageHeader(i18n.global.locale.value)
  return config
})

/** 응답 후: 인증 만료(401/403) 시 알림·로그인 이동, 로그인 실패 401은 토큰만 정리 */
http.interceptors.response.use(
  (response) => response,
  async (error) => {
    const status = error.response?.status
    const isAuthFailure = status === 401 || status === 403

    if (isAuthFailure) {
      const hadToken = Boolean(getAccessToken())
      if (hadToken && !isLoginRequest(error.config)) {
        await handleSessionExpired()
      } else if (status === 401) {
        clearTokens()
      }
    }
    return Promise.reject(error)
  }
)

/**
 * API/네트워크 오류에서 사용자에게 보여줄 메시지를 추출한다.
 * @param {import('axios').AxiosError} error - Axios 에러 객체
 * @returns {string} 서버 message 또는 i18n 기본 메시지
 */
export function getErrorMessage(error) {
  return error.response?.data?.message || error.message || i18n.global.t('error.generic')
}

export default http
