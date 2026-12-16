<script setup lang="ts">
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const step = computed(() => $clicks.value)

const maxScore = 80

const rows = [
  { rank: 1, model: 'DeepSeek-R1', score: 79.8, highlight: true },
  { rank: 2, model: 'OpenAI o1-1217', score: 79.2, highlight: false },
  { rank: 3, model: 'OpenAI o1-mini', score: 63.6, highlight: false },
]

const mitUses = [
  'Commercial use',
  'Modification',
  'Distribution',
  'Private use',
]
</script>

<template>
  <div class="bench-panel">
    <div class="bench-main">
      <div class="ev-part ev-capable">
        <div class="bench-title">AIME 2024 · Pass@1 (%)</div>
        <div class="bench-rows">
          <div
            v-for="row in rows"
            :key="row.model"
            class="bench-row"
            :class="{ highlight: row.highlight }"
          >
            <span class="bench-rank">#{{ row.rank }}</span>
            <span class="bench-model">{{ row.model }}</span>
            <span class="bench-bar-track">
              <span class="bench-bar-fill" :style="{ width: `${(row.score / maxScore) * 100}%` }" />
            </span>
            <span class="bench-score">{{ row.score.toFixed(1) }}</span>
          </div>
        </div>
      </div>

      <div class="ev-part ev-openness" :class="{ shown: step >= 1 }">
        <div class="lic-head">
          <span class="lic-badge">MIT</span>
          <span class="lic-title">License allows</span>
        </div>
        <div class="lic-grid">
          <div v-for="use in mitUses" :key="use" class="lic-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M5 12.5l4.2 4.2L19 7" />
            </svg>
            <span>{{ use }}</span>
          </div>
        </div>
      </div>

      <div class="ev-part ev-modifiable" :class="{ shown: step >= 2 }">
        <div class="lic-head">
          <span class="lic-badge">HF</span>
          <span class="lic-title">Student models</span>
        </div>
        <div class="student-stats">
          <div class="student-stat">
            <strong>3,335,022</strong>
            <span>AI models on Hugging Face</span>
          </div>
          <div class="student-stat">
            <strong>522</strong>
            <span>derived from DeepSeek-R1</span>
          </div>
        </div>
        <div class="student-note">DeepSeek-R1 derivatives: 325 finetunes · 122 adapters · 70 quantizations · 5 merges</div>
      </div>
    </div>

    <div class="bench-ref">
      Sources: DeepSeek-R1 technical report (Jan 2025) · MIT license · Hugging Face models directory & DeepSeek-R1 model page (Dec 2026)
    </div>
  </div>
</template>

<style scoped>
.bench-panel {
  margin-top: 12px;
  padding-top: 10px;
  border-top: 1px solid var(--line);
}

.bench-main {
  display: grid;
  grid-template-columns: 1.16fr 1fr 1.06fr;
  align-items: stretch;
}

.ev-part {
  min-width: 0;
  padding: 0 22px;
  opacity: 0;
  transform: translateY(6px);
  transition: opacity 0.4s ease, transform 0.4s ease;
}

.ev-part:first-child {
  padding-left: 0;
}

.ev-part:last-child {
  padding-right: 0;
}

.ev-part + .ev-part {
  border-left: 1px solid transparent;
  transition: opacity 0.4s ease, transform 0.4s ease, border-color 0.4s ease;
}

.ev-part.ev-capable,
.ev-part.shown {
  opacity: 1;
  transform: translateY(0);
}

.ev-part.shown {
  border-left-color: var(--line);
}

.bench-title {
  margin-bottom: 7px;
  font-family: var(--font-sans);
  font-size: 13.5px;
  font-weight: 700;
  letter-spacing: 0.01em;
  color: var(--ink);
}

.bench-rows {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.bench-row {
  display: grid;
  grid-template-columns: 22px 106px 1fr 36px;
  align-items: center;
  gap: 7px;
  min-height: 20px;
}

.bench-rank {
  font-family: var(--font-sans);
  font-size: 11px;
  font-weight: 600;
  color: var(--muted);
}

.bench-model {
  font-family: var(--font-sans);
  font-size: 12px;
  line-height: 1.2;
  color: var(--ink-soft);
  white-space: nowrap;
}

.bench-bar-track {
  position: relative;
  display: block;
  height: 7px;
  border-radius: 4px;
  background: #f0ede5;
  overflow: hidden;
}

.bench-bar-fill {
  display: block;
  height: 100%;
  border-radius: 4px;
  background: #cbc4b6;
}

.bench-score {
  font-family: var(--font-sans);
  font-size: 12px;
  font-weight: 600;
  text-align: right;
  color: var(--ink-soft);
}

.bench-row.highlight .bench-rank {
  color: var(--accent-strong);
}

.bench-row.highlight .bench-model {
  font-weight: 700;
  color: var(--ink);
}

.bench-row.highlight .bench-bar-fill {
  background: var(--accent);
}

.bench-row.highlight .bench-score {
  font-weight: 700;
  color: var(--accent-strong);
}

.lic-head {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 7px;
}

.lic-badge {
  display: inline-flex;
  align-items: center;
  padding: 1px 6px;
  border-radius: 4px;
  background: #f8f5ec;
  border: 1px solid var(--accent-line);
  font-family: var(--font-sans);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: var(--accent-strong);
}

.lic-title {
  font-family: var(--font-serif);
  font-size: 15px;
  font-weight: 600;
  color: var(--ink);
}

.lic-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  column-gap: 20px;
  row-gap: 4px;
}

.lic-item {
  display: flex;
  align-items: center;
  gap: 6px;
  font-family: var(--font-sans);
  font-size: 12.5px;
  line-height: 1.3;
  color: var(--ink-soft);
}

.lic-item svg {
  width: 14px;
  height: 14px;
  flex: none;
  color: var(--accent);
}

.student-stats {
  display: grid;
  grid-template-columns: 1.2fr 0.9fr;
  gap: 12px;
}

.student-stat strong {
  display: block;
  font-family: var(--font-serif);
  font-size: 21px;
  font-weight: 700;
  line-height: 1;
  color: var(--accent-strong);
}

.student-stat span {
  display: block;
  margin-top: 3px;
  font-family: var(--font-sans);
  font-size: 10.5px;
  line-height: 1.25;
  color: var(--ink-soft);
}

.student-note {
  margin-top: 5px;
  font-family: var(--font-sans);
  font-size: 9.5px;
  line-height: 1.3;
  color: var(--muted);
}

.bench-ref {
  margin-top: 8px;
  font-family: var(--font-sans);
  font-size: 10.5px;
  line-height: 1.3;
  color: var(--muted);
}
</style>
