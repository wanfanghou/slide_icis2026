<script setup lang="ts">
import { computed } from 'vue'
import { robustness } from '../data/icis2026'
import EChart from './EChart.vue'

const order = ['ModelCount', 'ShareBase', 'ShareDeepSeek', 'ShareDistill', 'SharePermissive']

const option = computed(() => {
  const byOutcome = Object.fromEntries(
    robustness.pretrendP.map(item => [item.outcome, item.p]),
  ) as Record<string, number>
  const values = order.map(key => byOutcome[key] ?? 0)

  return {
    animation: false,
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' },
      backgroundColor: '#ffffff',
      borderColor: '#e4e0d8',
      borderWidth: 1,
      textStyle: { color: '#1c2128', fontSize: 11, fontFamily: 'Inter, Segoe UI, sans-serif' },
      formatter: (params: Array<{ name: string; value: number }>) => {
        const item = params[0]
        return `${item.name}<br/>Joint pre-trend p = ${item.value.toFixed(3)}`
      },
    },
    grid: { left: 96, right: 46, top: 22, bottom: 20 },
    xAxis: {
      type: 'value',
      min: 0,
      max: 1,
      interval: 0.25,
      axisLabel: {
        color: '#9aa3af',
        fontSize: 9.5,
        fontFamily: 'Inter, Segoe UI, sans-serif',
      },
      splitLine: { lineStyle: { color: '#efede8' } },
      axisLine: { show: false },
      axisTick: { show: false },
    },
    yAxis: {
      type: 'category',
      inverse: true,
      data: order,
      axisLabel: {
        color: '#3d4652',
        fontSize: 10,
        fontFamily: 'Inter, Segoe UI, sans-serif',
      },
      axisLine: { lineStyle: { color: '#cfc8bc' } },
      axisTick: { show: false },
    },
    series: [
      {
        name: 'Joint pre-trend p',
        type: 'bar',
        barWidth: 13,
        data: values,
        itemStyle: {
          color: '#b08a3e',
          opacity: 0.85,
          borderRadius: [0, 2, 2, 0],
        },
        label: {
          show: true,
          position: 'right',
          color: '#3d4652',
          fontSize: 9.5,
          fontFamily: 'Inter, Segoe UI, sans-serif',
          formatter: (params: { value: number }) => params.value.toFixed(3),
        },
        markLine: {
          symbol: 'none',
          silent: true,
          lineStyle: { color: '#a03a3a', type: 'dashed', width: 1 },
          label: {
            formatter: '0.10',
            position: 'end',
            color: '#a03a3a',
            fontSize: 9,
            fontFamily: 'Inter, Segoe UI, sans-serif',
          },
          data: [{ xAxis: 0.1 }],
        },
      },
    ],
  }
})
</script>

<template>
  <EChart
    :option="option"
    height="170px"
    aria-label="Bar chart of joint pre-trend p-values for five outcomes, all above the 0.10 threshold"
  />
</template>
