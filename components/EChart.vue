<script setup lang="ts">
import { BarChart } from 'echarts/charts'
import {
  GridComponent,
  LegendComponent,
  MarkLineComponent,
  TooltipComponent,
} from 'echarts/components'
import { use } from 'echarts/core'
import { SVGRenderer } from 'echarts/renderers'
import VChart from 'vue-echarts'
import 'vue-echarts/style.css'

use([
  BarChart,
  GridComponent,
  LegendComponent,
  MarkLineComponent,
  TooltipComponent,
  SVGRenderer,
])

withDefaults(
  defineProps<{
    option: Record<string, any>
    height?: string
    ariaLabel?: string
  }>(),
  {
    height: '100%',
    ariaLabel: 'Chart',
  },
)
</script>

<template>
  <div class="chart-shell" :style="{ height }" role="img" :aria-label="ariaLabel">
    <VChart
      :option="option"
      autoresize
      :init-options="{ renderer: 'svg' }"
    />
  </div>
</template>
