<script setup lang="ts">
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const step = computed(() => $clicks.value)
const isActive = (n: number) => step.value === n
const isShown = (n: number) => step.value >= n
</script>

<template>
  <div class="design-blocks">
    <span v-click="1" class="click-anchor" />
    <span v-click="2" class="click-anchor" />
    <span v-click="3" class="click-anchor" />
    <span v-click="4" class="click-anchor" />

    <div class="design-block" :class="{ shown: isShown(1), active: isActive(1) }">
      <div class="design-label">IV</div>
      <div />
      <div class="design-content">Pre-R1 text-generation share × Post (2025/2–, excluding 2025/1)</div>
    </div>

    <div class="design-block design-block-dv" :class="{ shown: isShown(2), active: isActive(2) }">
      <div class="design-label">DV</div>
      <svg
        class="dv-lines"
        viewBox="0 0 70 130"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <circle cx="2" cy="65" r="3" fill="#b08a3e" />
        <g fill="none" stroke="#b08a3e" stroke-width="1.5" stroke-opacity="0.75">
          <path d="M 2 65 C 32 65, 36 12, 64 12" />
          <path d="M 2 65 C 32 65, 36 38, 64 38" />
          <path d="M 2 65 C 32 65, 36 65, 64 65" />
          <path d="M 2 65 C 32 65, 36 92, 64 92" />
          <path d="M 2 65 C 32 65, 36 118, 64 118" />
        </g>
      </svg>
      <div class="dv-items">
        <div class="dv-item">
          <span class="dv-name">ModelCount</span>
          <span class="dv-desc">Number of monthly releases.</span>
        </div>
        <div class="dv-item">
          <span class="dv-name">ShareDeepSeek</span>
          <span class="dv-desc">Share built on DeepSeek lineage.</span>
        </div>
        <div class="dv-item">
          <span class="dv-name">ShareDistill</span>
          <span class="dv-desc">Share of distilled models.</span>
        </div>
        <div class="dv-item">
          <span class="dv-name">ShareBase</span>
          <span class="dv-desc">Share of from-scratch base models.</span>
        </div>
        <div class="dv-item">
          <span class="dv-name">SharePermissive</span>
          <span class="dv-desc">Share of permissive-license releases.</span>
        </div>
      </div>
    </div>

    <div class="design-block" :class="{ shown: isShown(3), active: isActive(3) }">
      <div class="design-label">Controls</div>
      <div />
      <div class="design-controls-grid">
        <span>Task diversification (HHI)</span>
        <span>Task breadth</span>
        <span>Organizational scale</span>
        <span>Framework breadth</span>
        <span>Platform experience</span>
        <span>Recent activity</span>
      </div>
    </div>

    <div class="design-block" :class="{ shown: isShown(4), active: isActive(4) }">
      <div class="design-label">Fixed effects</div>
      <div />
      <div class="design-content">Organization and year-month</div>
    </div>
  </div>
</template>

<style scoped>
.design-blocks {
  display: flex;
  flex-direction: column;
  gap: 11px;
}

.click-anchor {
  display: none;
}

.design-block {
  position: relative;
  display: grid;
  grid-template-columns: 195px 70px 1fr;
  align-items: center;
  opacity: 0;
  transform: translateY(8px);
  transition: opacity 0.4s ease, transform 0.4s ease;
}

.design-block + .design-block::before {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  top: -6px;
  height: 1px;
  background: var(--line);
}

.design-block.shown {
  opacity: 1;
  transform: translateY(0);
}

.design-label {
  font-family: var(--font-serif);
  font-size: 28px;
  font-weight: 600;
  line-height: 1.15;
  color: var(--ink);
  display: inline-block;
  transform-origin: left center;
  transition: transform 0.35s ease, color 0.35s ease;
}

.design-block.active .design-label {
  color: var(--accent);
  font-weight: 700;
  transform: scale(1.15);
}

.design-content {
  font-family: var(--font-serif);
  font-size: 20px;
  line-height: 1.3;
  color: var(--ink-soft);
  transform-origin: left center;
  transition: transform 0.35s ease, color 0.35s ease;
}

.design-block.active .design-content {
  color: var(--ink);
  font-weight: 600;
  transform: scale(1.04);
}

.design-controls-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  column-gap: 24px;
  row-gap: 0;
  font-family: var(--font-serif);
  font-size: 19px;
  line-height: 1.22;
  color: var(--ink-soft);
  transform-origin: left center;
  transition: transform 0.35s ease, color 0.35s ease;
}

.design-block.active .design-controls-grid {
  color: var(--ink);
  font-weight: 600;
  transform: scale(1.03);
}

.design-block-dv {
  height: 130px;
  align-items: stretch;
}

.design-block-dv .design-label {
  align-self: center;
}

.dv-lines {
  width: 100%;
  height: 100%;
  overflow: visible;
}

.dv-items {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.dv-item {
  display: flex;
  align-items: baseline;
  gap: 10px;
  line-height: 1.2;
  transform-origin: left center;
  transition: transform 0.35s ease;
}

.dv-name {
  font-family: var(--font-serif);
  font-size: 21px;
  font-weight: 600;
  color: var(--ink);
}

.dv-desc {
  font-family: var(--font-serif);
  font-size: 18px;
  color: var(--ink-soft);
  transition: color 0.35s ease;
}

.design-block.active .dv-item {
  transform: scale(1.04);
}

.design-block.active .dv-desc {
  color: var(--ink);
  font-weight: 500;
}
</style>
