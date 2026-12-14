<script setup lang="ts">
withDefaults(
  defineProps<{
    ratio?: string
    gap?: string
    align?: 'start' | 'center' | 'stretch' | 'end'
  }>(),
  {
    ratio: '1fr 1fr',
    gap: '22px',
    align: 'stretch',
  },
)
</script>

<template>
  <div
    class="two-col"
    :style="{
      gridTemplateColumns: ratio,
      gap,
      alignItems: align,
    }"
  >
    <div class="two-col-left">
      <slot name="left" />
    </div>
    <div class="two-col-right">
      <slot name="right" />
    </div>
  </div>
</template>
