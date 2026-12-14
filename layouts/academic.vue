<script setup lang="ts">
defineProps<{
  section?: string
  heading?: string
  subtitle?: string
  dense?: boolean
}>()
</script>

<template>
  <div class="slidev-layout academic-slide" :class="{ 'is-dense': dense }">
    <header class="academic-header">
      <div class="academic-header-top">
        <span class="eyebrow">{{ section }}</span>
        <span class="academic-brand">ICIS 2026</span>
      </div>
      <h1 v-if="heading" class="academic-heading">{{ heading }}</h1>
      <p v-if="subtitle" class="academic-subtitle">{{ subtitle }}</p>
      <div class="academic-hairline" />
    </header>

    <main class="academic-body">
      <slot />
    </main>

    <footer class="academic-footer">
      <span class="academic-footer-title">Closed No More · DeepSeek-R1 &amp; AI Innovation</span>
      <span class="academic-pageno"><SlideCurrentNo /> / <SlidesTotal /></span>
    </footer>
  </div>
</template>
