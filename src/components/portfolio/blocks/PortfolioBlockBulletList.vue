<template>
  <article class="portfolio-block portfolio-block--bullet-list">
    <h3 v-if="block.title" class="portfolio-block__title">{{ block.title }}</h3>
    <ul class="portfolio-bullets">
      <li v-for="(item, index) in block.items" :key="item.id || index">{{ item.content }}</li>
    </ul>
  </article>
</template>

<script setup>
defineProps({
  block: { type: Object, required: true },
})
</script>
