<script setup lang="ts">
withDefaults(
  defineProps<{
    kicker?: string
    title?: string
    accent?: boolean
    flush?: boolean
  }>(),
  {
    accent: false,
    flush: false,
  },
)
</script>

<template>
  <section class="panel" :class="{ 'panel-accent': accent, 'panel-flush': flush }">
    <div v-if="kicker || title" class="panel-title">
      <span v-if="kicker" class="panel-kicker">{{ kicker }}</span>
      <span v-if="title">{{ title }}</span>
    </div>
    <slot />
  </section>
</template>
