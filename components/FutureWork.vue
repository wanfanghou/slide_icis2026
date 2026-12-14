<script setup lang="ts">
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
import unslothLogo from '../assets/unsloth-logo.png'

const { $clicks } = useSlideContext()
const step = computed(() => $clicks.value)
const isShown = (n: number) => step.value >= n
const isActive = (n: number) => step.value === n
</script>

<template>
  <div class="fw-wrap">
    <span v-click="1" class="click-anchor" />
    <span v-click="2" class="click-anchor" />
    <span v-click="3" class="click-anchor" />
    <span v-click="4" class="click-anchor" />

    <div class="fw-item" :class="{ shown: isShown(1), active: isActive(1) }">
      <div class="fw-art">
        <svg viewBox="0 0 120 84" aria-hidden="true">
          <rect x="16" y="52" width="15" height="22" rx="3" fill="currentColor" fill-opacity="0.28" />
          <rect x="38" y="42" width="15" height="32" rx="3" fill="currentColor" fill-opacity="0.45" />
          <rect x="60" y="31" width="15" height="43" rx="3" fill="currentColor" fill-opacity="0.65" />
          <rect x="82" y="18" width="15" height="56" rx="3" fill="currentColor" />
          <path d="M12 56 C42 48, 66 36, 98 16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" />
          <path d="M86 12 L100 15 L90 26" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </div>
      <div class="fw-body">
        <div class="fw-title">Profit</div>
        <div class="fw-question">How do open-source AI models make profit?</div>
      </div>
    </div>

    <div class="fw-item" :class="{ shown: isShown(2), active: isActive(2) }">
      <div class="fw-art">
        <svg viewBox="0 0 120 84" aria-hidden="true">
          <rect x="5" y="31" width="34" height="24" rx="6" fill="currentColor" />
          <path d="M39 42 C52 42, 52 12, 64 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-opacity="0.6" />
          <path d="M39 43 C52 43, 52 31, 64 31" fill="none" stroke="currentColor" stroke-width="1.6" stroke-opacity="0.6" />
          <path d="M39 45 C52 45, 52 50, 64 50" fill="none" stroke="currentColor" stroke-width="1.6" stroke-opacity="0.6" />
          <path d="M39 46 C52 46, 52 69, 64 69" fill="none" stroke="currentColor" stroke-width="1.6" stroke-opacity="0.6" />
          <rect x="64" y="6" width="48" height="13" rx="4.5" fill="none" stroke="currentColor" stroke-width="1.8" />
          <rect x="64" y="25" width="48" height="13" rx="4.5" fill="none" stroke="currentColor" stroke-width="1.8" />
          <rect x="64" y="43" width="48" height="13" rx="4.5" fill="none" stroke="currentColor" stroke-width="1.8" />
          <rect x="64" y="62" width="48" height="13" rx="4.5" fill="none" stroke="currentColor" stroke-width="1.8" />
        </svg>
      </div>
      <div class="fw-body">
        <div class="fw-title">Innovation form</div>
        <div class="fw-question">What new forms of innovation do open-source models enable — fine-tune, adapter, merge, quant?</div>
      </div>
    </div>

    <div class="fw-item" :class="{ shown: isShown(3), active: isActive(3) }">
      <div class="fw-art">
        <svg viewBox="0 0 120 84" aria-hidden="true">
          <rect x="8" y="16" width="15" height="15" rx="4" fill="currentColor" fill-opacity="0.35" />
          <rect x="27" y="16" width="15" height="15" rx="4" fill="currentColor" fill-opacity="0.25" />
          <rect x="8" y="35" width="15" height="15" rx="4" fill="currentColor" fill-opacity="0.25" />
          <rect x="27" y="35" width="15" height="15" rx="4" fill="currentColor" fill-opacity="0.18" />
          <path d="M50 38 L68 38" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
          <path d="M62 32 L70 38 L62 44" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
          <circle cx="94" cy="40" r="27" fill="none" stroke="currentColor" stroke-width="1.6" stroke-opacity="0.5" stroke-dasharray="3 5" />
          <circle cx="94" cy="31" r="8" fill="currentColor" />
          <path d="M80 58 C80 46, 108 46, 108 58" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" />
        </svg>
      </div>
      <div class="fw-body">
        <div class="fw-title">Organizational form</div>
        <div class="fw-question">How do open-source models change organizational forms — e.g. OPC?</div>
      </div>
    </div>

    <div class="fw-item" :class="{ shown: isShown(4), active: isActive(4) }">
      <div class="fw-art fw-art-logo">
        <img class="fw-unsloth" :src="unslothLogo" alt="Unsloth">
      </div>
      <div class="fw-body">
        <div class="fw-title">Business model</div>
        <div class="fw-question">How do open-source models change business models — e.g. Unsloth?</div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.fw-wrap {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 30px 36px;
}

.click-anchor {
  display: none;
}

.fw-item {
  display: grid;
  grid-template-columns: 112px 1fr;
  gap: 16px;
  align-items: center;
  opacity: 0;
  transform: translateY(10px);
  transition: opacity 0.4s ease, transform 0.4s ease;
}

.fw-item.shown {
  opacity: 1;
  transform: translateY(0);
}

.fw-art {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 84px;
  color: var(--ink-soft);
  opacity: 0.7;
  transition: color 0.35s ease, opacity 0.35s ease, transform 0.35s ease;
}

.fw-art svg {
  width: 100%;
  height: 100%;
  overflow: visible;
}

.fw-item.active .fw-art {
  color: var(--accent);
  opacity: 1;
  transform: scale(1.06);
}

.fw-art-logo .fw-unsloth {
  max-width: 112px;
  height: auto;
}

.fw-item.active .fw-art-logo {
  opacity: 1;
  transform: scale(1.06);
}

.fw-title {
  font-family: var(--font-serif);
  font-size: 25px;
  font-weight: 600;
  line-height: 1.15;
  color: var(--ink);
  transition: color 0.3s ease;
}

.fw-item.active .fw-title {
  color: var(--accent-strong);
}

.fw-question {
  margin-top: 5px;
  font-family: var(--font-serif);
  font-size: 18.5px;
  line-height: 1.38;
  color: var(--ink-soft);
}

.fw-item.active .fw-question {
  color: var(--ink);
}
</style>
