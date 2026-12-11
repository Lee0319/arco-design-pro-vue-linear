<template>
  <a-card class="metric-card">
    <a-space direction="vertical" fill :size="4">
      <a-statistic :title="label" :value="value" :precision="precision">
        <template v-if="suffix" #suffix>&#160;{{ suffix }}</template>
      </a-statistic>
      <!-- 无说明的指标也占一行，保证各卡折线在同一水平线上 -->
      <a-typography-text type="secondary">
        {{ caption || '\u00A0' }}
      </a-typography-text>
      <Chart :option="chartOption" height="40px" />
    </a-space>
  </a-card>
</template>

<script lang="ts" setup>
  import useChartOption, { getThemeColor } from '@/hooks/chart-option';

  const props = withDefaults(
    defineProps<{
      // 指标名
      label: string;
      // 主数值
      value: number;
      // 小数位
      precision?: number;
      // 数值后缀：副数值或单位
      suffix?: string;
      // 指标说明
      caption?: string;
      // 迷你折线采样点
      points: number[];
    }>(),
    { precision: 0, suffix: '', caption: '' }
  );

  const { chartOption } = useChartOption(() => {
    const primary = getThemeColor('--primary-6');
    const min = Math.min(...props.points);
    const max = Math.max(...props.points);
    // 恒定序列没有值域，给一个虚拟区间让线落在中间
    const pad = max - min || 1;
    // 有无波动：恒定序列只画线，不填充面积，避免糊成一条色块
    const hasWave = max !== min;
    return {
      grid: { left: 0, right: 0, top: 4, bottom: 0 },
      tooltip: { show: false },
      xAxis: {
        type: 'category',
        show: false,
        boundaryGap: false,
        data: props.points.map((_, index) => index),
      },
      yAxis: {
        type: 'value',
        show: false,
        min: min - pad * 0.8,
        max: max + pad * 0.8,
      },
      series: [
        {
          type: 'line',
          data: props.points,
          symbol: 'none',
          lineStyle: { color: `rgb(${primary})`, width: 1.5 },
          areaStyle: hasWave ? { color: `rgba(${primary}, 0.12)` } : undefined,
        },
      ],
    };
  });
</script>

<script lang="ts">
  export default {
    name: 'MetricCard',
  };
</script>

<style scoped lang="less">
  // 仅做栅格等高，卡片外观全部交给主题包
  .metric-card {
    height: 100%;
  }
</style>
