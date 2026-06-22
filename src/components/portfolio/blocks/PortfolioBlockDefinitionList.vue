<template>
  <article class="portfolio-block portfolio-block--definition-list">
    <h3 v-if="block.title" class="portfolio-block__title">{{ block.title }}</h3>
    <dl class="portfolio-definitions">
      <template v-for="(item, index) in block.items" :key="item.id || index">
        <dt>{{ item.title }}</dt>
        <dd>{{ item.content }}</dd>
      </template>
    </dl>
  </article>
</template>

<script setup>
defineProps({
  block: { type: Object, required: true },
})
</script>
