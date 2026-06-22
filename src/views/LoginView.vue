<template>
  <div class="auth-page">
    <div class="auth-card">
      <h1>{{ t('login.title') }}</h1>
      <p class="subtitle">{{ t('login.subtitle') }}</p>

      <div v-if="successMessage" class="alert alert-success">{{ successMessage }}</div>
      <div v-if="errorMessage" class="alert alert-error">{{ errorMessage }}</div>

      <form @submit.prevent="handleSubmit">
        <div class="form-group">
          <label for="email">{{ t('login.email') }}</label>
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
          <label for="password">{{ t('login.password') }}</label>
          <input
            id="password"
            v-model="form.password"
            type="password"
            autocomplete="current-password"
            :placeholder="t('common.passwordMinPlaceholder')"
            required
            :disabled="loading"
          />
        </div>

        <button type="submit" class="btn btn-primary" :disabled="loading">
          {{ loading ? t('login.submitting') : t('login.submit') }}
        </button>
      </form>

      <p class="auth-footer">
        {{ t('login.noAccount') }}
        <RouterLink to="/register">{{ t('login.registerLink') }}</RouterLink>
      </p>
    </div>
  </div>
</template>

<script setup>
import { onMounted, reactive, ref } from 'vue'
import { useRoute, useRouter, RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { login } from '../api/auth'
import { getErrorMessage } from '../api/http'
import { saveTokens } from '../utils/token'

const { t } = useI18n()
const router = useRouter()
const route = useRoute()

const form = reactive({
  email: '',
  password: '',
})

const loading = ref(false)
const errorMessage = ref('')
const successMessage = ref('')

/** 회원가입 완료 후 리다이렉트 시 안내 메시지를 표시한다. */
onMounted(() => {
  if (route.query.registered === '1') {
    successMessage.value = t('login.registeredSuccess')
  }
})

/**
 * 로그인 폼 제출: API 로그인 → 토큰 저장 → 홈(또는 redirect)으로 이동.
 * @returns {Promise<void>}
 */
async function handleSubmit() {
  errorMessage.value = ''
  successMessage.value = ''
  loading.value = true

  try {
    const { data } = await login({
      email: form.email.trim(),
      password: form.password,
    })
    saveTokens(data)

    const redirect = route.query.redirect || '/home'
    await router.push(redirect)
  } catch (error) {
    errorMessage.value = getErrorMessage(error)
  } finally {
    loading.value = false
  }
}
</script>
