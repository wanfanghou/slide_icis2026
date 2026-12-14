<script setup lang="ts">
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const step = computed(() => $clicks.value)
const isShown = (n: number) => step.value >= n - 1
const isActive = (n: number) => step.value === n - 1
</script>

<template>
  <div class="hypotheses">
    <span v-click="1" class="click-anchor" />
    <span v-click="2" class="click-anchor" />

    <div class="hyp-row" :class="{ shown: isShown(1), active: isActive(1) }">
      <div class="hyp-tile">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M4 20V14" />
          <path d="M9.3 20V10" />
          <path d="M14.7 20V6" />
          <path d="M20 20V3" />
          <path d="M3 20h18" />
        </svg>
      </div>
      <div class="hyp-name">H1 · Productivity</div>
      <div class="hyp-desc">Will DeepSeek-R1 lead AI model vendors to release more models, or fewer?</div>
    </div>

    <div class="hyp-row" :class="{ shown: isShown(2), active: isActive(2) }">
      <div class="hyp-tile">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="5" cy="12" r="2" />
          <circle cx="18.5" cy="6" r="2" />
          <circle cx="18.5" cy="18" r="2" />
          <path d="M7 12h3c3 0 3-6 6.5-6" />
          <path d="M7 12h3c3 0 3 6 6.5 6" />
        </svg>
      </div>
      <div class="hyp-name">H2 · Direction</div>
      <div class="hyp-desc">Will they release more DeepSeek-derived and distilled models — or more original foundation models?</div>
    </div>

    <div class="hyp-row" :class="{ shown: isShown(3), active: isActive(3) }">
      <div class="hyp-tile">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M8 10V7a4 4 0 0 1 7.6-1.7" />
          <rect x="5" y="10" width="14" height="10" rx="2.2" />
          <circle cx="12" cy="15" r="1.4" fill="currentColor" stroke="none" />
        </svg>
      </div>
      <div class="hyp-name">H3 · Openness</div>
      <div class="hyp-desc">Will they be more open, or more closed?</div>
    </div>
  </div>
</template>

<style scoped>
.hypotheses {
  display: flex;
  flex-direction: column;
  gap: 26px;
}

.click-anchor {
  display: none;
}

.hyp-row {
  display: grid;
  grid-template-columns: 56px 320px 1fr;
  gap: 22px;
  align-items: center;
  opacity: 0;
  transform: translateY(8px);
  transition: opacity 0.4s ease, transform 0.4s ease;
}

.hyp-row.shown {
  opacity: 1;
  transform: translateY(0);
}

.hyp-tile {
  width: 54px;
  height: 54px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 12px;
  border: 1px solid #e5e2db;
  background: #faf9f6;
  color: var(--accent);
  transition: border-color 0.35s ease, box-shadow 0.35s ease, transform 0.35s ease;
}

.hyp-row.active .hyp-tile {
  border-color: rgba(176, 138, 62, 0.55);
  box-shadow: 0 0 0 2px rgba(176, 138, 62, 0.08);
  transform: scale(1.04);
}

.hyp-tile svg {
  width: 30px;
  height: 30px;
}

.hyp-name {
  font-family: var(--font-serif);
  font-size: 32px;
  font-weight: 600;
  line-height: 1.12;
  color: var(--ink);
  transition: color 0.35s ease;
}

.hyp-row.active .hyp-name {
  color: var(--accent-strong);
}

.hyp-desc {
  font-family: var(--font-serif);
  font-size: 23px;
  line-height: 1.45;
  color: var(--ink-soft);
}
</style>
