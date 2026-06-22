import http from './http'

/**
 * 회원가입 API 호출.
 * @param {{ email: string, password: string, name: string, birthDate: string, gender: string }} payload - 가입 정보
 * @returns {Promise<import('axios').AxiosResponse>} 사용자 정보 (201)
 */
export function register({ email, password, name, birthDate, gender }) {
  return http.post('/api/auth/register', { email, password, name, birthDate, gender })
}

/**
 * 로그인 API 호출.
 * @param {{ email: string, password: string }} payload - 로그인 정보
 * @returns {Promise<import('axios').AxiosResponse>} accessToken, refreshToken, expiresIn (200)
 */
export function login({ email, password }) {
  return http.post('/api/auth/login', { email, password })
}

/**
 * 현재 로그인 사용자 프로필 조회. Authorization 헤더 필요.
 * @returns {Promise<import('axios').AxiosResponse>} id, email, name, createdAt (200)
 */
export function getMe() {
  return http.get('/api/users/me')
}
