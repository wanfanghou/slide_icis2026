<script setup lang="ts">
defineProps<{
  section?: string
  heading?: string
}>()
</script>

<template>
  <div class="slidev-layout academic-closing">
    <header class="academic-header">
      <div class="academic-header-top">
        <span class="eyebrow">{{ section }}</span>
        <span class="academic-brand">ICIS 2026</span>
      </div>
      <h1 v-if="heading" class="academic-heading">{{ heading }}</h1>
      <div class="academic-hairline" />
    </header>
    <main class="academic-body">
      <slot />
    </main>
  </div>
</template>
