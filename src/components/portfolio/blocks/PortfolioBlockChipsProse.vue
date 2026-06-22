<template>
  <article class="portfolio-block portfolio-block--chips-prose">
    <h3 v-if="block.title" class="portfolio-block__title">{{ block.title }}</h3>
    <ul v-if="tags.length" class="portfolio-tags portfolio-tags--ai">
      <li v-for="tag in tags" :key="tag">{{ tag }}</li>
    </ul>
    <p v-if="block.body" class="portfolio-ai__desc">{{ block.body }}</p>
  </article>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  block: { type: Object, required: true },
})

const tags = computed(() =>
  (props.block.items || [])
    .filter((item) => item.itemType === 'TAG' && item.tag)
    .map((item) => item.tag)
)
</script>
