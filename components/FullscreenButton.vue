<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

const isFullscreen = ref(false)
const button = ref<HTMLButtonElement | null>(null)

function syncFullscreen() {
  isFullscreen.value = Boolean(document.fullscreenElement)
  if (document.activeElement === button.value) button.value?.blur()
}

async function toggleFullscreen() {
  button.value?.blur()
  try {
    if (document.fullscreenElement) await document.exitFullscreen()
    else await document.documentElement.requestFullscreen()
  } catch {
    // Browser may reject fullscreen without a direct user gesture.
  } finally {
    button.value?.blur()
  }
}

onMounted(() => document.addEventListener('fullscreenchange', syncFullscreen))
onBeforeUnmount(() => document.removeEventListener('fullscreenchange', syncFullscreen))
</script>

<template>
  <button
    ref="button"
    type="button"
    tabindex="-1"
    class="fullscreen-btn"
    :aria-label="isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'"
    :title="isFullscreen ? 'Exit fullscreen (F)' : 'Fullscreen (F)'"
    @mousedown.prevent
    @click="toggleFullscreen"
  >
    <svg v-if="!isFullscreen" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M4 9V4h5" />
      <path d="M20 9V4h-5" />
      <path d="M4 15v5h5" />
      <path d="M20 15v5h-5" />
    </svg>
    <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M9 4v5H4" />
      <path d="M15 4v5h5" />
      <path d="M9 20v-5H4" />
      <path d="M15 20v-5h5" />
    </svg>
  </button>
</template>

<style scoped>
.fullscreen-btn {
  position: fixed;
  top: 18px;
  right: 22px;
  z-index: 300;
  width: 36px;
  height: 36px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  border: 1px solid var(--line);
  border-radius: 9px;
  background: rgba(255, 255, 255, 0.88);
  color: var(--muted);
  cursor: pointer;
  opacity: 0.7;
  transition: opacity 0.2s ease, color 0.2s ease, border-color 0.2s ease, background 0.2s ease;
}

.fullscreen-btn:hover {
  opacity: 1;
  color: var(--accent-strong);
  border-color: var(--accent-line);
  background: #ffffff;
}

.fullscreen-btn svg {
  width: 18px;
  height: 18px;
  display: block;
}

@media print {
  .fullscreen-btn {
    display: none;
  }
}
</style>
