<template>
  <div class="portfolio">
    <div v-if="errorMessage" class="portfolio-alert alert alert-error">{{ errorMessage }}</div>

    <template v-if="authenticated && home">
      <section class="portfolio-hero">
        <div class="portfolio-hero__content">
          <span class="portfolio-badge">{{ home.hero.badge }}</span>
          <h1 class="portfolio-hero__title">{{ home.hero.title }}</h1>
          <p class="portfolio-hero__subtitle">{{ home.hero.subtitle }}</p>
          <div class="portfolio-stats">
            <div class="portfolio-stat">
              <span class="portfolio-stat__value">{{ home.hero.statYears }}</span>
              <span class="portfolio-stat__label">{{ t('home.hero.statYears') }}</span>
            </div>
            <div class="portfolio-stat">
              <span class="portfolio-stat__value">{{ home.hero.statRole }}</span>
              <span class="portfolio-stat__label">{{ t('home.hero.statRole') }}</span>
            </div>
            <div class="portfolio-stat">
              <span class="portfolio-stat__value">{{ home.hero.statScope }}</span>
              <span class="portfolio-stat__label">{{ t('home.hero.statScope') }}</span>
            </div>
          </div>
        </div>
        <div class="portfolio-hero__actions">
          <button type="button" class="btn btn-ghost" @click="handleLogout">
            {{ t('home.logout') }}
          </button>
        </div>
      </section>

      <section class="portfolio-section">
        <header class="portfolio-section__header">
          <h2>{{ t('home.career.title') }}</h2>
          <p>{{ t('home.career.subtitle') }}</p>
        </header>
        <div class="portfolio-timeline">
          <article
            v-for="(item, index) in home.careers"
            :key="item.id"
            class="portfolio-timeline__item"
          >
            <div class="portfolio-timeline__marker">
              <span class="portfolio-timeline__dot" :class="{ 'is-current': item.current }" />
            </div>
            <div class="portfolio-timeline__card">
              <div class="portfolio-timeline__meta">
                <time>{{ item.period }}</time>
                <span v-if="item.current" class="portfolio-pill portfolio-pill--active">
                  {{ t('home.career.current') }}
                </span>
              </div>
              <h3>{{ item.company }}</h3>
              <p class="portfolio-timeline__role">{{ item.role }}</p>
              <p class="portfolio-timeline__desc">{{ item.description }}</p>
            </div>
          </article>
        </div>
      </section>

      <section class="portfolio-section">
        <header class="portfolio-section__header">
          <h2>{{ t('home.skills.title') }}</h2>
          <p>{{ t('home.skills.subtitle') }}</p>
        </header>
        <div class="portfolio-grid portfolio-grid--skills">
          <div
            v-for="group in home.skillGroups"
            :key="group.id"
            class="portfolio-card portfolio-card--skill"
          >
            <h3>{{ group.label }}</h3>
            <ul class="portfolio-tags">
              <li v-for="skill in group.skills" :key="skill">{{ skill }}</li>
            </ul>
          </div>
        </div>
      </section>

      <section v-if="home.education || home.credentials.length" class="portfolio-section portfolio-section--credentials">
        <header class="portfolio-section__header">
          <h2>{{ t('home.credentials.title') }}</h2>
        </header>
        <div class="portfolio-credentials">
          <div v-if="home.education" class="portfolio-card portfolio-card--edu">
            <span class="portfolio-card__label">{{ home.education.major }}</span>
            <h3>{{ home.education.school }}</h3>
            <p>{{ home.education.period }} · {{ home.education.gpa }}</p>
          </div>
          <ul class="portfolio-certs">
            <li v-for="cert in home.credentials" :key="cert.id">
              <span class="portfolio-certs__icon" aria-hidden="true">◆</span>
              {{ formatCredential(cert) }}
            </li>
          </ul>
        </div>
      </section>

      <section v-if="home.coverLetter" class="portfolio-section">
        <header class="portfolio-section__header">
          <h2>{{ home.coverLetter.title }}</h2>
          <p v-if="home.coverLetter.subtitle">{{ home.coverLetter.subtitle }}</p>
        </header>
        <div class="portfolio-cover-letter">
          <PortfolioBlockRenderer
            v-for="block in home.coverLetter.blocks"
            :key="block.id"
            :block="block"
          />
        </div>
      </section>

      <section v-if="home.customBlocks.length" class="portfolio-section">
        <div class="portfolio-custom-blocks">
          <PortfolioBlockRenderer
            v-for="block in home.customBlocks"
            :key="block.id"
            :block="block"
          />
        </div>
      </section>
    </template>

    <p v-else-if="!errorMessage" class="portfolio-loading">{{ t('common.loading') }}</p>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { getMe } from '../api/auth'
import { getPortfolioHome } from '../api/portfolio'
import { getErrorMessage } from '../api/http'
import { clearTokens } from '../utils/token'
import PortfolioBlockRenderer from '../components/portfolio/PortfolioBlockRenderer.vue'

const { t } = useI18n()
const router = useRouter()
const authenticated = ref(false)
const errorMessage = ref('')
const home = ref(null)

onMounted(loadHome)

/**
 * 세션 검증 후 포트폴리오 홈 데이터를 로드한다.
 * @returns {Promise<void>}
 */
async function loadHome() {
  try {
    await getMe()
    authenticated.value = true
    const { data } = await getPortfolioHome()
    home.value = data
  } catch (error) {
    if (error.response?.status === 401 || error.response?.status === 403) {
      return
    }
    errorMessage.value = getErrorMessage(error)
  }
}

/**
 * 자격·어학 항목 표시 문자열을 만든다.
 * @param {{ name: string, detail?: string }} cert
 * @returns {string}
 */
function formatCredential(cert) {
  return cert.detail ? `${cert.name} (${cert.detail})` : cert.name
}

/**
 * 토큰 삭제 후 로그인 페이지로 이동한다.
 * @returns {Promise<void>}
 */
async function handleLogout() {
  clearTokens()
  await router.push({ name: 'login' })
}
</script>
