<template>
  <div class="app-shell">
    <header class="app-header">
      <LanguageSelector />
    </header>
    <main class="app-main">
      <RouterView />
    </main>
  </div>
</template>

<script setup>
import { RouterView } from 'vue-router'
import LanguageSelector from './components/LanguageSelector.vue'
</script>
