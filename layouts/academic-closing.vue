<script setup lang="ts">
import TocDrawer from '../components/TocDrawer.vue'
import FullscreenButton from '../components/FullscreenButton.vue'

defineProps<{
  section?: string
  heading?: string
}>()
</script>

<template>
  <div class="slidev-layout academic-closing">
    <TocDrawer />
    <FullscreenButton />
    <header class="academic-header">
      <h1 v-if="heading" class="academic-heading">{{ heading }}</h1>
    </header>
    <main class="academic-body">
      <slot />
    </main>
  </div>
</template>
