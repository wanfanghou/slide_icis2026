<script setup lang="ts">
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
import hfLogo from '../assets/huggingface-logo.svg'
import qwenLogo from '../assets/qwen-logo.svg'
import metaLogo from '../assets/meta-logo.svg'
import deepseekLogo from '../assets/deepseek-logo.svg'
import mistralLogo from '../assets/mistral-logo.svg'
import nvidiaLogo from '../assets/nvidia-logo.svg'
import googleLogo from '../assets/google-logo.svg'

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
      <div class="data-label data-label-source">
        <img class="data-source-logo" :src="hfLogo" alt="Hugging Face logo">
        <span>Data crawled from the Hugging Face public API</span>
      </div>
    </div>

    <div class="data-block" :class="{ shown: isShown(2), active: isActive(2) }">
      <div class="data-value">2,715,140</div>
      <div class="data-label entity-label">
        <span>Model records</span>
        <span class="entity-strip" aria-label="Examples of famous models on Hugging Face">
          <span class="entity-chip"><img :src="qwenLogo" alt="Qwen">Qwen2.5</span>
          <span class="entity-chip"><img :src="deepseekLogo" alt="DeepSeek">DeepSeek-R1</span>
          <span class="entity-chip"><img :src="metaLogo" alt="Meta Llama">Llama 3</span>
          <span class="entity-chip"><img :src="mistralLogo" alt="Mistral AI">Mistral 7B</span>
          <span class="entity-chip"><img :src="googleLogo" alt="Google Gemma">Gemma 2</span>
        </span>
      </div>
    </div>

    <div class="data-block" :class="{ shown: isShown(3), active: isActive(3) }">
      <div class="data-value">3,787</div>
      <div class="data-label entity-label">
        <span>Organizations</span>
        <span class="entity-strip" aria-label="Examples of organizations on Hugging Face">
          <span class="entity-chip"><img :src="qwenLogo" alt="Qwen">Qwen</span>
          <span class="entity-chip"><img :src="metaLogo" alt="Meta Llama">Llama</span>
          <span class="entity-chip"><img :src="deepseekLogo" alt="DeepSeek">DeepSeek</span>
          <span class="entity-chip"><img :src="mistralLogo" alt="Mistral AI">Mistral</span>
          <span class="entity-chip"><img :src="nvidiaLogo" alt="NVIDIA">NVIDIA</span>
        </span>
      </div>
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

.data-label-source {
  display: flex;
  align-items: center;
  gap: 10px;
}

.entity-label {
  display: flex;
  align-items: center;
  gap: 12px;
}

.entity-strip {
  display: inline-flex;
  align-items: center;
  gap: 10px;
}

.entity-chip {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-family: var(--font-serif);
  font-size: 13.5px;
  font-weight: 500;
  line-height: 1;
  color: var(--ink-soft);
  white-space: nowrap;
}

.entity-chip img {
  width: 19px;
  height: 19px;
  display: block;
  flex: none;
}

.data-source-logo {
  width: 25px;
  height: 25px;
  flex: none;
  display: block;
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
