<template>
  <article class="portfolio-block portfolio-block--checklist">
    <h3 v-if="block.title" class="portfolio-block__title">{{ block.title }}</h3>
    <p v-if="block.body" class="portfolio-block__body">{{ block.body }}</p>
    <ul class="portfolio-checklist">
      <li v-for="(item, index) in block.items" :key="item.id || index">
        <span class="portfolio-checklist__icon" aria-hidden="true">✓</span>
        <span>{{ item.content }}</span>
      </li>
    </ul>
  </article>
</template>

<script setup>
defineProps({
  block: { type: Object, required: true },
})
</script>
