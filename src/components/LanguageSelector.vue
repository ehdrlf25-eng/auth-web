<template>
  <div class="language-selector">
    <label :for="selectId" class="language-label">{{ t('common.language') }}</label>
    <select :id="selectId" :value="currentLocale" class="language-select" @change="onChange">
      <option value="ko">한국어</option>
      <option value="en">English</option>
    </select>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { setAppLocale } from '../i18n'

const { t, locale } = useI18n()
const selectId = `lang-${Math.random().toString(36).slice(2, 9)}`

const currentLocale = computed(() => locale.value)

/**
 * 콤보박스 변경 시 앱·API 언어를 전환한다.
 * @param {Event} event - change 이벤트
 */
function onChange(event) {
  const value = event.target.value
  if (value === 'ko' || value === 'en') {
    setAppLocale(value)
  }
}
</script>

<style scoped>
.language-selector {
  display: flex;
  align-items: center;
  gap: 8px;
}

.language-label {
  font-size: 0.875rem;
  color: var(--text-muted);
  white-space: nowrap;
}

.language-select {
  padding: 6px 10px;
  font-size: 0.875rem;
  font-family: inherit;
  color: var(--text);
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 6px;
  cursor: pointer;
}

.language-select:focus {
  outline: none;
  border-color: var(--primary);
}
</style>
