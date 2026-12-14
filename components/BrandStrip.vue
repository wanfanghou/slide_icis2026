<script setup lang="ts">
import BrandMark from './BrandMark.vue'
</script>

<template>
  <div class="brand-strip">
    <div class="brand-item">
      <BrandMark brand="deepseek" size="md" />
      <span class="brand-label">DeepSeek-R1</span>
    </div>
    <span class="brand-sep" aria-hidden="true" />
    <div class="brand-item">
      <BrandMark brand="huggingface" size="md" />
      <span class="brand-label">Hugging Face</span>
    </div>
  </div>
</template>

<style scoped>
.brand-strip {
  display: inline-flex;
  align-items: center;
  gap: 22px;
}

.brand-item {
  display: inline-flex;
  align-items: center;
  gap: 12px;
}

.brand-label {
  font-family: var(--font-serif);
  font-size: 21px;
  font-weight: 600;
  line-height: 1.1;
  color: var(--ink);
}

.brand-sep {
  width: 1px;
  height: 28px;
  background: var(--line);
}
</style>
