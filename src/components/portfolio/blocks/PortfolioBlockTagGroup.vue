<template>
  <article class="portfolio-block portfolio-block--tag-group">
    <h3 v-if="block.title" class="portfolio-block__title">{{ block.title }}</h3>
    <div class="portfolio-grid portfolio-grid--skills">
      <div v-for="(group, index) in groups" :key="index" class="portfolio-card portfolio-card--skill">
        <h4>{{ group.label }}</h4>
        <ul class="portfolio-tags">
          <li v-for="tag in group.tags" :key="tag">{{ tag }}</li>
        </ul>
      </div>
    </div>
  </article>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  block: { type: Object, required: true },
})

const groups = computed(() => {
  const map = new Map()
  for (const item of props.block.items || []) {
    const label = item.title || 'Tags'
    if (!map.has(label)) {
      map.set(label, [])
    }
    const tag = item.tag || item.content
    if (tag) {
      map.get(label).push(tag)
    }
  }
  return [...map.entries()].map(([label, tags]) => ({ label, tags }))
})
</script>
