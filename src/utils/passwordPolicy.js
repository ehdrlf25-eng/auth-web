export const PASSWORD_MAX_LENGTH = 100

const RULES = [
  { key: 'minLength', test: (password) => password.length >= 8 },
  { key: 'uppercase', test: (password) => /[A-Z]/.test(password) },
  { key: 'lowercase', test: (password) => /[a-z]/.test(password) },
  { key: 'digit', test: (password) => /\d/.test(password) },
  { key: 'special', test: (password) => /[^A-Za-z0-9]/.test(password) },
]

/**
 * 비밀번호 복잡도 규칙별 통과 여부를 반환한다.
 * @param {string} password
 * @returns {Array<{ key: string, passed: boolean }>}
 */
export function checkPasswordRules(password) {
  return RULES.map((rule) => ({
    key: rule.key,
    passed: rule.test(password),
  }))
}

/**
 * 비밀번호가 복잡도·길이 규칙을 모두 만족하는지 검사한다.
 * @param {string} password
 * @returns {boolean}
 */
export function isPasswordValid(password) {
  if (!password || password.length > PASSWORD_MAX_LENGTH) {
    return false
  }
  return checkPasswordRules(password).every((rule) => rule.passed)
}
