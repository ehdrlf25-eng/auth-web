<template>
  <component :is="renderer" :block="block" />
</template>

<script setup>
import { computed } from 'vue'
import PortfolioBlockCardGrid from './blocks/PortfolioBlockCardGrid.vue'
import PortfolioBlockChecklist from './blocks/PortfolioBlockChecklist.vue'
import PortfolioBlockChipsProse from './blocks/PortfolioBlockChipsProse.vue'
import PortfolioBlockProse from './blocks/PortfolioBlockProse.vue'
import PortfolioBlockTagCloud from './blocks/PortfolioBlockTagCloud.vue'
import PortfolioBlockTagGroup from './blocks/PortfolioBlockTagGroup.vue'
import PortfolioBlockBulletList from './blocks/PortfolioBlockBulletList.vue'
import PortfolioBlockDefinitionList from './blocks/PortfolioBlockDefinitionList.vue'

const props = defineProps({
  block: {
    type: Object,
    required: true,
  },
})

const rendererMap = {
  PROSE: PortfolioBlockProse,
  CARD_GRID: PortfolioBlockCardGrid,
  TAG_GROUP: PortfolioBlockTagGroup,
  CHECKLIST: PortfolioBlockChecklist,
  CHIPS_PROSE: PortfolioBlockChipsProse,
  TAG_CLOUD: PortfolioBlockTagCloud,
  BULLET_LIST: PortfolioBlockBulletList,
  DEFINITION_LIST: PortfolioBlockDefinitionList,
}

const renderer = computed(() => rendererMap[props.block.blockType] || PortfolioBlockProse)
</script>
