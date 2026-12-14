<script setup lang="ts">
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
import hfLogo from '../assets/huggingface-logo.svg'

const { $clicks } = useSlideContext()
const step = computed(() => $clicks.value)
const isActive = (n: number) => step.value === n
const isShown = (n: number) => step.value >= n
</script>

<template>
  <div class="data-layout">
    <div class="data-blocks">
    <span v-click="1" class="click-anchor" />
    <span v-click="2" class="click-anchor" />
    <span v-click="3" class="click-anchor" />
    <span v-click="4" class="click-anchor" />
    <span v-click="5" class="click-anchor" />
    <span v-click="6" class="click-anchor" />

    <div class="data-block" :class="{ shown: isShown(1), active: isActive(1) }">
      <div class="data-value">March 2026</div>
      <div class="data-label">Data crawled from the public API</div>
    </div>

    <div class="data-block" :class="{ shown: isShown(2), active: isActive(2) }">
      <div class="data-value">2,715,140</div>
      <div class="data-label">Model records</div>
    </div>

    <div class="data-block" :class="{ shown: isShown(3), active: isActive(3) }">
      <div class="data-value">3,787</div>
      <div class="data-label">Organizations</div>
    </div>

    <div class="data-block" :class="{ shown: isShown(4), active: isActive(4) }">
      <div class="data-value">108,119</div>
      <div class="data-label">Organization-months, March 2022 – March 2026</div>
    </div>

    <div class="data-block" :class="{ shown: isShown(5), active: isActive(5) }">
      <div class="data-value">51</div>
      <div class="data-label">Excluded — bulk accounts &gt; 200 releases/month: bartowski, QuantFactory (quantization), huggingtweets (scripted uploads)</div>
    </div>

    <div class="data-block" :class="{ shown: isShown(6), active: isActive(6) }">
      <div class="data-value">Rules</div>
      <div class="data-label">
        Keep organizations with ≥ 3 pre-R1 releases<br>
        Panel: monthly from first release through March 2026<br>
        Drop January 2025 (partial treatment month)
      </div>
    </div>
    </div>

    <aside class="data-brand">
      <div class="data-brand-tile">
        <img :src="hfLogo" alt="Hugging Face logo">
      </div>
      <div class="data-brand-text">
        <div class="data-brand-name">Hugging Face</div>
        <div class="data-brand-sub">Public model API</div>
      </div>
    </aside>
  </div>
</template>

<style scoped>
.data-layout {
  position: relative;
}

.data-blocks {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.data-brand {
  position: absolute;
  top: 0;
  right: 0;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 14px 8px 10px;
  border: 1px solid var(--line);
  border-radius: 12px;
  background: #ffffff;
}

.data-brand-tile {
  width: 42px;
  height: 42px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
  border: 1px solid #e5e2db;
  background: #ffffff;
}

.data-brand-tile img {
  width: 28px;
  height: 28px;
  display: block;
}

.data-brand-name {
  font-family: var(--font-serif);
  font-size: 18px;
  font-weight: 600;
  line-height: 1.15;
  color: var(--ink);
}

.data-brand-sub {
  margin-top: 2px;
  font-size: 11.5px;
  line-height: 1.25;
  color: var(--muted);
}

.click-anchor {
  display: none;
}

.data-block {
  display: grid;
  grid-template-columns: 210px 1fr;
  align-items: baseline;
  opacity: 0;
  transform: translateY(8px);
  transition: opacity 0.4s ease, transform 0.4s ease;
}

.data-block.shown {
  opacity: 1;
  transform: translateY(0);
}

.data-value {
  font-family: var(--font-serif);
  font-size: 32px;
  font-weight: 600;
  line-height: 1.1;
  color: var(--ink);
  transform-origin: left center;
  transition: transform 0.35s ease, color 0.35s ease;
}

.data-block.active .data-value {
  color: var(--accent);
  font-weight: 700;
  transform: scale(1.12);
}

.data-label {
  font-family: var(--font-serif);
  font-size: 20px;
  line-height: 1.35;
  color: var(--ink-soft);
  transform-origin: left center;
  transition: transform 0.35s ease, color 0.35s ease;
}

.data-block.active .data-label {
  color: var(--ink);
  font-weight: 600;
  transform: scale(1.02);
}
</style>
