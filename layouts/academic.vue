<script setup lang="ts">
import TocDrawer from '../components/TocDrawer.vue'
import FullscreenButton from '../components/FullscreenButton.vue'

defineProps<{
  section?: string
  heading?: string
  subtitle?: string
  dense?: boolean
}>()
</script>

<template>
  <div class="slidev-layout academic-slide" :class="{ 'is-dense': dense }">
    <TocDrawer />
    <FullscreenButton />
    <header class="academic-header">
      <h1 v-if="heading" class="academic-heading">{{ heading }}</h1>
      <p v-if="subtitle" class="academic-subtitle">{{ subtitle }}</p>
    </header>

    <main class="academic-body">
      <slot />
    </main>

    <footer class="academic-footer">
      <span class="academic-pageno"><SlideCurrentNo /> / <SlidesTotal /></span>
    </footer>
  </div>
</template>
