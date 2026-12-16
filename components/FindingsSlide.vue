<script setup lang="ts">
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
import hfLogo from '../assets/huggingface-logo.svg'

const { $clicks } = useSlideContext()
const step = computed(() => $clicks.value)
const isShown = (n: number) => step.value >= n - 1
const isActive = (n: number) => step.value === n - 1
</script>

<template>
  <div class="findings">
    <span v-click="1" class="click-anchor" />
    <span v-click="2" class="click-anchor" />
    <span v-click="3" class="click-anchor" />

    <div class="finding-row" :class="{ shown: isShown(1), active: isActive(1) }">
      <div class="finding-tile hf">
        <img :src="hfLogo" alt="Hugging Face">
      </div>
      <div class="finding-name">More releases</div>
      <div class="finding-desc">DeepSeek-R1 leads vendors to release more models.</div>
    </div>

    <div class="finding-row" :class="{ shown: isShown(2), active: isActive(2) }">
      <div class="finding-tile ds">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="currentColor"
            d="M23.748 4.651c-.254-.124-.364.113-.512.233-.051.04-.094.09-.137.137-.372.397-.806.657-1.373.626-.829-.046-1.537.214-2.163.848-.133-.782-.575-1.248-1.247-1.548-.352-.155-.708-.311-.955-.65-.172-.24-.219-.509-.305-.774-.055-.16-.11-.323-.293-.35-.2-.031-.278.136-.356.276-.313.572-.434 1.202-.422 1.84.027 1.436.633 2.58 1.838 3.393.137.094.172.187.129.323-.082.28-.18.553-.266.833-.055.179-.137.218-.328.14a5.5 5.5 0 0 1-1.737-1.179c-.857-.828-1.631-1.743-2.597-2.46a12 12 0 0 0-.689-.47c-.985-.957.13-1.743.387-1.836.27-.098.094-.433-.778-.428-.872.003-1.67.295-2.687.685a3 3 0 0 1-.465.136 9.6 9.6 0 0 0-2.883-.101c-1.885.21-3.39 1.1-4.497 2.622C.082 8.776-.231 10.854.152 13.02c.403 2.284 1.568 4.175 3.36 5.653 1.857 1.533 3.997 2.284 6.438 2.14 1.482-.085 3.132-.284 4.994-1.86.47.234.962.328 1.78.398.629.058 1.235-.031 1.705-.129.735-.155.684-.836.418-.961-2.155-1.004-1.682-.595-2.112-.926 1.095-1.295 2.768-3.598 3.284-6.733.05-.346.115-.834.108-1.114-.004-.171.035-.238.23-.257a4.2 4.2 0 0 0 1.545-.475c1.397-.763 1.96-2.016 2.093-3.517.02-.23-.004-.467-.247-.588M11.58 18.168c-2.088-1.642-3.101-2.183-3.52-2.16-.39.024-.32.472-.234.763.09.288.207.487.371.74.114.167.192.416-.113.603-.673.416-1.842-.14-1.897-.168-1.361-.801-2.5-1.86-3.301-3.306-.775-1.393-1.225-2.888-1.299-4.482-.02-.385.094-.522.477-.592a4.7 4.7 0 0 1 1.53-.038c2.131.311 3.946 1.264 5.467 2.774.868.86 1.525 1.887 2.202 2.89.72 1.066 1.494 2.082 2.48 2.915.348.291.626.513.892.677-.802.09-2.14.109-3.055-.615zm1.001-6.44a.306.306 0 0 1 .415-.287.3.3 0 0 1 .113.074.3.3 0 0 1 .086.214c0 .17-.136.307-.308.307a.303.303 0 0 1-.306-.307m3.11 1.596c-.2.081-.4.151-.591.16a1.25 1.25 0 0 1-.798-.254c-.274-.23-.47-.358-.551-.758a1.7 1.7 0 0 1 .015-.588c.07-.327-.007-.537-.238-.727-.188-.156-.426-.199-.689-.199a.6.6 0 0 1-.254-.078.253.253 0 0 1-.114-.358 1 1 0 0 1 .192-.21c.356-.202.767-.136 1.146.016.352.144.618.408 1.001.782.392.451.462.576.685.915.176.264.336.536.446.848.066.194-.02.353-.25.45"
          />
        </svg>
      </div>
      <div class="finding-name">More derivatives</div>
      <div class="finding-desc">Vendors build on DeepSeek-R1 — more DeepSeek-derived and distilled models, fewer original foundation models.</div>
    </div>

    <div class="finding-row" :class="{ shown: isShown(3), active: isActive(3) }">
      <div class="finding-tile open">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M8 10V7a4 4 0 0 1 7.6-1.7" />
          <rect x="5" y="10" width="14" height="10" rx="2.2" />
          <circle cx="12" cy="15" r="1.4" fill="currentColor" stroke="none" />
        </svg>
      </div>
      <div class="finding-name">More open</div>
      <div class="finding-desc">Vendors license more permissively.</div>
    </div>

    <div class="finding-close" :class="{ shown: step >= 3, active: step === 3 }">
      DeepSeek-R1 shifts vendors toward <strong>building on an existing AI model</strong> — not <strong>original base model</strong>.
    </div>
  </div>
</template>

<style scoped>
.findings {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.click-anchor {
  display: none;
}

.finding-row {
  display: grid;
  grid-template-columns: 56px 256px 1fr;
  gap: 16px;
  align-items: center;
  opacity: 0;
  transform: translateY(8px);
  transition: opacity 0.4s ease, transform 0.4s ease;
}

.finding-row.shown {
  opacity: 1;
  transform: translateY(0);
}

.finding-tile {
  width: 54px;
  height: 54px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 12px;
  border: 1px solid #e5e2db;
  background: #faf9f6;
  transition: border-color 0.35s ease, box-shadow 0.35s ease, transform 0.35s ease;
}

.finding-row.active .finding-tile {
  border-color: rgba(176, 138, 62, 0.55);
  box-shadow: 0 0 0 2px rgba(176, 138, 62, 0.08);
  transform: scale(1.04);
}

.finding-tile.hf {
  background: #ffffff;
  border-color: #e5e2db;
}

.finding-tile.hf img {
  width: 32px;
  height: 32px;
  display: block;
}

.finding-tile.ds {
  background: #edf3ff;
  border-color: #d6defc;
  color: #5786fe;
}

.finding-tile.ds svg {
  width: 32px;
  height: 32px;
}

.finding-tile.open {
  color: var(--accent);
}

.finding-tile.open svg {
  width: 30px;
  height: 30px;
}

.finding-name {
  font-family: var(--font-serif);
  font-size: 32px;
  font-weight: 600;
  line-height: 1.12;
  color: var(--ink);
  transition: color 0.35s ease;
}

.finding-row.active .finding-name {
  color: var(--accent-strong);
}

.finding-desc {
  font-family: var(--font-serif);
  font-size: 23px;
  line-height: 1.45;
  color: var(--ink-soft);
}

.finding-close {
  margin-top: 6px;
  font-family: var(--font-serif);
  font-size: 23px;
  font-weight: 500;
  line-height: 1.4;
  color: var(--ink-soft);
  opacity: 0;
  transform: translateY(8px);
  transition: opacity 0.4s ease, transform 0.4s ease;
}

.finding-close.shown {
  opacity: 1;
  transform: translateY(0);
}

.finding-close strong {
  font-weight: 600;
  color: var(--accent-strong);
}
</style>
