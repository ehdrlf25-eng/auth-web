<template>
  <div class="auth-page">
    <div class="auth-card">
      <h1>{{ t('register.title') }}</h1>
      <p class="subtitle">{{ t('register.subtitle') }}</p>

      <div v-if="errorMessage" class="alert alert-error">{{ errorMessage }}</div>

      <form @submit.prevent="handleSubmit">
        <div class="form-group">
          <label for="name">{{ t('register.name') }}</label>
          <input
            id="name"
            v-model="form.name"
            type="text"
            autocomplete="name"
            :placeholder="t('common.namePlaceholder')"
            required
            minlength="2"
            maxlength="50"
            :disabled="loading"
          />
        </div>

        <div class="form-group">
          <label for="email">{{ t('register.email') }}</label>
          <input
            id="email"
            v-model="form.email"
            type="email"
            autocomplete="email"
            :placeholder="t('common.emailPlaceholder')"
            required
            :disabled="loading"
          />
        </div>

        <div class="form-group">
          <label for="birthDate">{{ t('register.birthDate') }}</label>
          <input
            id="birthDate"
            v-model="form.birthDate"
            type="date"
            required
            :max="maxBirthDate"
            :disabled="loading"
          />
        </div>

        <div class="form-group">
          <label for="gender">{{ t('register.gender') }}</label>
          <select id="gender" v-model="form.gender" required :disabled="loading">
            <option value="" disabled>{{ t('register.genderSelect') }}</option>
            <option value="MALE">{{ t('register.genderMale') }}</option>
            <option value="FEMALE">{{ t('register.genderFemale') }}</option>
            <option value="OTHER">{{ t('register.genderOther') }}</option>
          </select>
        </div>

        <div class="form-group">
          <label for="password">{{ t('register.password') }}</label>
          <input
            id="password"
            v-model="form.password"
            type="password"
            autocomplete="new-password"
            :placeholder="t('common.passwordMinPlaceholder')"
            required
            minlength="8"
            maxlength="100"
            :disabled="loading"
            @input="handlePasswordInput"
          />
          <div v-if="passwordHintVisible" class="password-hint" aria-live="polite">
            <p v-if="passwordValid" class="password-hint__valid">{{ t('register.passwordValid') }}</p>
            <ul v-else class="password-hint__rules">
              <li
                v-for="rule in failedPasswordRules"
                :key="rule.key"
              >
                {{ t(`register.passwordHint.${rule.key}`) }}
              </li>
            </ul>
          </div>
        </div>

        <div class="form-group">
          <label for="passwordConfirm">{{ t('register.passwordConfirm') }}</label>
          <input
            id="passwordConfirm"
            v-model="form.passwordConfirm"
            type="password"
            autocomplete="new-password"
            :placeholder="t('register.passwordConfirmPlaceholder')"
            required
            :disabled="loading"
          />
        </div>

        <button type="submit" class="btn btn-primary" :disabled="loading">
          {{ loading ? t('register.submitting') : t('register.submit') }}
        </button>
      </form>

      <p class="auth-footer">
        {{ t('register.hasAccount') }}
        <RouterLink to="/login">{{ t('register.loginLink') }}</RouterLink>
      </p>
    </div>
  </div>
</template>

<script setup>
import { computed, reactive, ref } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { register } from '../api/auth'
import { getErrorMessage } from '../api/http'
import { checkPasswordRules, isPasswordValid } from '../utils/passwordPolicy'

const { t } = useI18n()
const router = useRouter()

const form = reactive({
  name: '',
  email: '',
  birthDate: '',
  gender: '',
  password: '',
  passwordConfirm: '',
})

const loading = ref(false)
const errorMessage = ref('')
const passwordHintVisible = ref(false)

const passwordValid = computed(() => isPasswordValid(form.password))

const failedPasswordRules = computed(() =>
  checkPasswordRules(form.password).filter((rule) => !rule.passed)
)

/** 비밀번호 입력 시 복잡도 안내를 표시한다. */
function handlePasswordInput() {
  passwordHintVisible.value = true
}

/** 오늘 이전 날짜만 선택 가능 (미래 생년월일 방지) */
const maxBirthDate = computed(() => {
  const today = new Date()
  return today.toISOString().slice(0, 10)
})

/**
 * 회원가입 폼 제출: 비밀번호 확인 후 API 호출 → 로그인 페이지로 이동.
 * @returns {Promise<void>}
 */
async function handleSubmit() {
  errorMessage.value = ''

  if (!isPasswordValid(form.password)) {
    passwordHintVisible.value = true
    errorMessage.value = t('register.passwordInvalid')
    return
  }

  if (form.password !== form.passwordConfirm) {
    errorMessage.value = t('register.passwordMismatch')
    return
  }

  loading.value = true

  try {
    await register({
      name: form.name.trim(),
      email: form.email.trim(),
      birthDate: form.birthDate,
      gender: form.gender,
      password: form.password,
    })
    await router.push({ name: 'login', query: { registered: '1' } })
  } catch (error) {
    errorMessage.value = getErrorMessage(error)
  } finally {
    loading.value = false
  }
}
</script>
