<script setup lang="ts">
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
import {
  formatCount,
  formatEstimate,
  formatR2,
  formatSe,
  mainResults,
} from '../data/icis2026'
import BrandMark from './BrandMark.vue'

const { $clicks } = useSlideContext()
const step = computed(() => $clicks.value)

const cellClass = (column: number) => ({
  shown: step.value >= column,
  active: step.value === column,
})

const conclusions = [
  {
    tag: 'H1',
    text: 'Vendors with more pre-R1 text-generation models release more models (+54.3%).',
  },
  {
    tag: 'H2',
    text: 'They release fewer from-scratch base models (−7.6%).',
  },
  {
    tag: 'H2',
    text: 'They release more DeepSeek-derived models (+2.0%).',
  },
  {
    tag: 'H2',
    text: 'They release more distilled models (+2.4%).',
  },
  {
    tag: 'H3',
    text: 'They license more permissively — more open, not more closed.',
  },
]
</script>

<template>
  <div class="reg-reveal">
    <span v-click="1" class="click-anchor" />
    <span v-click="2" class="click-anchor" />
    <span v-click="3" class="click-anchor" />
    <span v-click="4" class="click-anchor" />
    <span v-click="5" class="click-anchor" />

    <table class="results-table reg-table">
      <thead>
        <tr>
          <th aria-label="Variable" />
          <th v-for="result in mainResults" :key="result.id" :class="cellClass(result.column)">
            <span class="col-index">({{ result.column }})</span>
            <span class="col-name">{{ result.outcome }}<sub>{{ result.subtitle }}</sub></span>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="coef-row">
          <td>
            <span class="mono">TreatProp<sub>i</sub> × Post<sub>t</sub></span>
          </td>
          <td v-for="result in mainResults" :key="result.id" :class="cellClass(result.column)">
            {{ formatEstimate(result.estimate) }}<span class="stars">{{ result.stars }}</span>
          </td>
        </tr>
        <tr class="se-row">
          <td />
          <td v-for="result in mainResults" :key="result.id" :class="cellClass(result.column)">
            {{ formatSe(result.se) }}
          </td>
        </tr>
        <tr class="sep-row">
          <td colspan="6" />
        </tr>
        <tr class="stat-row">
          <td>Controls &amp; FE</td>
          <td v-for="result in mainResults" :key="result.id" :class="cellClass(result.column)">Yes</td>
        </tr>
        <tr class="stat-row">
          <td>Estimator</td>
          <td v-for="result in mainResults" :key="result.id" :class="cellClass(result.column)">{{ result.estimator }}</td>
        </tr>
        <tr class="stat-row">
          <td>N (org-months)</td>
          <td v-for="result in mainResults" :key="result.id" :class="cellClass(result.column)">{{ formatCount(result.n) }}</td>
        </tr>
        <tr class="stat-row">
          <td>Pseudo/Adj. R²</td>
          <td v-for="result in mainResults" :key="result.id" :class="cellClass(result.column)">{{ formatR2(result.r2) }}</td>
        </tr>
      </tbody>
    </table>

    <div class="results-note">
      SE clustered by organization in parentheses. January 2025 excluded. Controls &amp; org/month FE in all columns.
      <span class="accent-text">*** p &lt; 0.01, ** p &lt; 0.05, * p &lt; 0.10.</span>
    </div>

    <div class="reg-conclusions">
      <div
        v-for="(c, i) in conclusions"
        :key="c.tag + i"
        class="reg-concl"
        :class="{ hidden: step < i + 1, active: step === i + 1, passed: step > i + 1 }"
      >
        <span class="concl-tag">{{ c.tag }}</span>
        <span class="concl-text">{{ c.text }}</span>
      </div>
    </div>

    <div class="reg-brands" aria-label="DeepSeek-R1 and Hugging Face">
      <BrandMark brand="deepseek" size="sm" />
      <BrandMark brand="huggingface" size="sm" />
    </div>
  </div>
</template>

<style scoped>
.reg-reveal {
  position: relative;
  display: flex;
  flex-direction: column;
}

.reg-brands {
  position: absolute;
  right: 0;
  bottom: 2px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.click-anchor {
  display: none;
}

.reg-table {
  font-family: var(--font-serif);
  font-size: 16px;
}

.reg-table thead th {
  font-family: var(--font-serif);
  font-size: 16px;
  font-weight: 600;
  padding: 7px 8px 8px;
}

.reg-table .col-index {
  font-family: var(--font-serif);
  font-size: 13px;
  margin-bottom: 2px;
}

.reg-table .col-name {
  font-family: var(--font-serif);
  font-size: 16px;
  font-weight: 600;
  letter-spacing: -0.01em;
}

.reg-table .coef-row td {
  font-size: 21.5px;
  font-weight: 650;
  padding: 7px 8px 2px;
}

.reg-table .se-row td {
  font-size: 14.5px;
  padding: 0 8px 6px;
}

.reg-table .stat-row td {
  font-size: 15px;
  padding: 3px 8px;
}

.reg-table td:first-child,
.reg-table th:first-child {
  font-size: 15px;
}

.reg-table th,
.reg-table td {
  transition: opacity 0.35s ease, color 0.35s ease, background-color 0.35s ease;
}

.reg-table th:not(:first-child):not(.shown),
.reg-table td:not(:first-child):not(.shown) {
  opacity: 0;
}

.reg-table th.shown,
.reg-table td.shown {
  opacity: 1;
}

.reg-table th.active,
.reg-table td.active {
  color: var(--accent-strong);
  background-color: rgba(176, 138, 62, 0.1);
}

.reg-table th.active .col-index {
  color: var(--accent-strong);
}

.reg-conclusions {
  display: flex;
  flex-direction: column;
  gap: 1px;
  margin-top: 4px;
}

.results-note {
  margin-top: 7px;
  font-size: 12px;
  line-height: 1.4;
}

.reg-concl {
  display: flex;
  align-items: baseline;
  gap: 10px;
  font-family: var(--font-serif);
  font-size: 19px;
  font-weight: 500;
  line-height: 1.3;
  color: var(--muted);
  opacity: 1;
  transform-origin: left center;
  transition: color 0.3s ease, transform 0.3s ease, opacity 0.35s ease;
}

.reg-concl.hidden {
  opacity: 0;
  transform: translateY(6px);
}

.reg-concl.passed {
  color: var(--ink);
}

.reg-concl.active {
  color: var(--accent);
  font-weight: 700;
  transform: scale(1.03);
}

.concl-tag {
  font-weight: 700;
  color: var(--accent);
}

.reg-concl.passed .concl-tag {
  color: var(--ink-soft);
}
</style>
