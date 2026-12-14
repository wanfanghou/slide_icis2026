<script setup lang="ts">
withDefaults(
  defineProps<{
    label?: string
    tone?: 'accent' | 'neutral' | 'positive' | 'negative'
  }>(),
  {
    tone: 'accent',
  },
)
</script>

<template>
  <div class="callout" :class="`tone-${tone}`">
    <span v-if="label" class="callout-label">{{ label }}</span>
    <div class="callout-body">
      <slot />
    </div>
  </div>
</template>
