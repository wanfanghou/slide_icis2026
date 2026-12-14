<script setup lang="ts">
import {
  formatCount,
  formatEstimate,
  formatR2,
  formatSe,
  mainResults,
} from '../data/icis2026'
</script>

<template>
  <div class="results-wrap">
    <table class="results-table">
      <thead>
        <tr>
          <th aria-label="Variable" />
          <th v-for="result in mainResults" :key="result.id">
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
          <td v-for="result in mainResults" :key="result.id">
            {{ formatEstimate(result.estimate) }}<span class="stars">{{ result.stars }}</span>
          </td>
        </tr>
        <tr class="se-row">
          <td />
          <td v-for="result in mainResults" :key="result.id">
            {{ formatSe(result.se) }}
          </td>
        </tr>
        <tr class="sep-row">
          <td colspan="6" />
        </tr>
        <tr class="stat-row">
          <td>Controls</td>
          <td v-for="result in mainResults" :key="result.id">Yes</td>
        </tr>
        <tr class="stat-row">
          <td>Org FE</td>
          <td v-for="result in mainResults" :key="result.id">Yes</td>
        </tr>
        <tr class="stat-row">
          <td>Month FE</td>
          <td v-for="result in mainResults" :key="result.id">Yes</td>
        </tr>
        <tr class="stat-row">
          <td>Estimator</td>
          <td v-for="result in mainResults" :key="result.id">{{ result.estimator }}</td>
        </tr>
        <tr class="stat-row">
          <td>N (org-months)</td>
          <td v-for="result in mainResults" :key="result.id">{{ formatCount(result.n) }}</td>
        </tr>
        <tr class="stat-row">
          <td>Pseudo/Adj. R²</td>
          <td v-for="result in mainResults" :key="result.id">{{ formatR2(result.r2) }}</td>
        </tr>
      </tbody>
    </table>
    <div class="results-note">
      Note: ModelCount is estimated by PPML; share outcomes by OLS. All specifications include lagged
      controls, organization fixed effects, and month fixed effects. Standard errors clustered by
      organization in parentheses. January 2025 is excluded.
      <span class="accent-text">*** p &lt; 0.01, ** p &lt; 0.05, * p &lt; 0.10.</span>
    </div>
  </div>
</template>
