<template>
  <article class="portfolio-block portfolio-block--card-grid">
    <header v-if="block.title" class="portfolio-block__header">
      <h3>{{ block.title }}</h3>
    </header>
    <div class="portfolio-grid portfolio-grid--achievements">
      <article
        v-for="(item, index) in block.items"
        :key="item.id || index"
        class="portfolio-card portfolio-card--achievement"
      >
        <span class="portfolio-card__index">{{ String(index + 1).padStart(2, '0') }}</span>
        <span v-if="item.tag" class="portfolio-pill">{{ item.tag }}</span>
        <h4>{{ item.title }}</h4>
        <p>{{ item.content }}</p>
      </article>
    </div>
  </article>
</template>

<script setup>
defineProps({
  block: { type: Object, required: true },
})
</script>
