<script setup lang="ts">
defineProps<{
  code: string
  title: string
}>()
</script>

<template>
  <article class="hypothesis-card">
    <div class="hyp-code">{{ code }}</div>
    <div class="hyp-title">{{ title }}</div>
    <div class="hyp-body">
      <slot />
    </div>
  </article>
</template>
