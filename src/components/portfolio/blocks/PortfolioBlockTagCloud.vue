<template>
  <article class="portfolio-block portfolio-block--tag-cloud">
    <h3 v-if="block.title" class="portfolio-block__title">{{ block.title }}</h3>
    <ul class="portfolio-tags">
      <li v-for="(item, index) in block.items" :key="item.id || index">
        {{ item.tag || item.content }}
      </li>
    </ul>
  </article>
</template>

<script setup>
defineProps({
  block: { type: Object, required: true },
})
</script>
