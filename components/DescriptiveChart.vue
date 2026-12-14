<script setup lang="ts">
import { computed } from 'vue'
import { descriptiveByVariable } from '../data/icis2026'
import EChart from './EChart.vue'

const variables = ['ModelCount', 'ShareBase', 'ShareDeepSeek', 'ShareDistill', 'SharePermissive']
const labels = ['ModelCount', 'ShareBase', 'ShareDeepSeek', 'ShareDistill', 'SharePermissive']

const option = computed(() => {
  const means = variables.map(key => descriptiveByVariable[key]?.mean ?? 0)
  const p90 = variables.map(key => descriptiveByVariable[key]?.p90 ?? 0)

  const formatValue = (value: number) =>
    value >= 0.1 ? value.toFixed(2) : value.toFixed(3)

  return {
    animation: false,
    color: ['#b08a3e', '#bdb6a8'],
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' },
      backgroundColor: '#ffffff',
      borderColor: '#e4e0d8',
      borderWidth: 1,
      textStyle: { color: '#1c2128', fontSize: 11, fontFamily: 'Inter, Segoe UI, sans-serif' },
      valueFormatter: (value: number) => value.toFixed(3),
    },
    legend: {
      top: 0,
      right: 4,
      itemWidth: 11,
      itemHeight: 7,
      textStyle: { color: '#6f747d', fontSize: 10.5, fontFamily: 'Inter, Segoe UI, sans-serif' },
      data: ['Mean', 'P90'],
    },
    grid: { left: 96, right: 42, top: 26, bottom: 20 },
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
      data: labels,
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
        name: 'Mean',
        type: 'bar',
        barWidth: 9,
        barGap: '12%',
        data: means,
        itemStyle: { borderRadius: [0, 2, 2, 0] },
        label: {
          show: true,
          position: 'right',
          color: '#3f444c',
          fontSize: 10.5,
          fontFamily: 'Inter, Segoe UI, sans-serif',
          formatter: (params: { value: number }) => formatValue(params.value),
        },
      },
      {
        name: 'P90',
        type: 'bar',
        barWidth: 9,
        data: p90,
        itemStyle: { borderRadius: [0, 2, 2, 0], opacity: 0.75 },
        label: {
          show: true,
          position: 'right',
          color: '#6f747d',
          fontSize: 10.5,
          fontFamily: 'Inter, Segoe UI, sans-serif',
          formatter: (params: { value: number }) =>
            params.value > 0 ? formatValue(params.value) : '',
        },
      },
    ],
  }
})
</script>

<template>
  <EChart
    :option="option"
    height="218px"
    aria-label="Grouped bar chart comparing mean and 90th percentile of key outcomes from Table 1"
  />
</template>
