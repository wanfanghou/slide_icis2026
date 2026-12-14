<script setup lang="ts">
withDefaults(
  defineProps<{
    value: string
    label: string
    note?: string
    tone?: 'neutral' | 'accent' | 'positive' | 'negative'
  }>(),
  {
    tone: 'neutral',
  },
)
</script>

<template>
  <div class="stat-card" :class="`tone-${tone}`">
    <div class="stat-value">{{ value }}</div>
    <div class="stat-label">{{ label }}</div>
    <div v-if="note" class="stat-note">{{ note }}</div>
  </div>
</template>
