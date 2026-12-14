<script setup lang="ts">
import { computed } from 'vue'
import deepseekLogo from '../assets/deepseek-logo.svg'
import hfLogo from '../assets/huggingface-logo.svg'

const props = withDefaults(defineProps<{
  brand: 'deepseek' | 'huggingface'
  size?: 'sm' | 'md' | 'lg'
}>(), {
  size: 'md',
})

const src = computed(() => (props.brand === 'deepseek' ? deepseekLogo : hfLogo))
const label = computed(() => (props.brand === 'deepseek' ? 'DeepSeek' : 'Hugging Face'))
</script>

<template>
  <span class="brand-tile" :class="[brand, size]">
    <img :src="src" :alt="label">
  </span>
</template>

<style scoped>
.brand-tile {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  border-radius: 10px;
  border: 1px solid transparent;
}

.brand-tile img {
  display: block;
}

.brand-tile.deepseek {
  background: #edf3ff;
  border-color: #d6defc;
}

.brand-tile.huggingface {
  background: #ffffff;
  border-color: #e5e2db;
}

.brand-tile.sm {
  width: 30px;
  height: 30px;
  border-radius: 8px;
}

.brand-tile.sm img {
  width: 18px;
  height: 18px;
}

.brand-tile.md {
  width: 44px;
  height: 44px;
  border-radius: 11px;
}

.brand-tile.md img {
  width: 28px;
  height: 28px;
}

.brand-tile.lg {
  width: 54px;
  height: 54px;
  border-radius: 13px;
}

.brand-tile.lg img {
  width: 34px;
  height: 34px;
}
</style>
