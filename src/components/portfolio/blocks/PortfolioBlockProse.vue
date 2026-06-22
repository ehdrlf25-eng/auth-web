<template>
  <article class="portfolio-block portfolio-block--prose">
    <h3 v-if="block.title" class="portfolio-block__title">{{ block.title }}</h3>
    <p v-if="block.subtitle" class="portfolio-block__subtitle">{{ block.subtitle }}</p>
    <p v-if="block.body" class="portfolio-block__body">{{ block.body }}</p>
  </article>
</template>

<script setup>
defineProps({
  block: { type: Object, required: true },
})
</script>
