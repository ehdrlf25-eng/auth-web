import http from './http'

/**
 * GET /api/portfolio/home — 로케일별 홈 포트폴리오
 * @returns {Promise<import('axios').AxiosResponse>}
 */
export function getPortfolioHome() {
  return http.get('/api/portfolio/home')
}

/**
 * GET /api/portfolio/block-types — 블록 디자인 카탈로그
 * @returns {Promise<import('axios').AxiosResponse>}
 */
export function getBlockTypes() {
  return http.get('/api/portfolio/block-types')
}
