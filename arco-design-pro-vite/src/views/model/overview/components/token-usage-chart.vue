<template>
  <Chart class="token-chart" :option="chartOption" height="120px" />
</template>

<script lang="ts" setup>
  import { computed } from 'vue';
  import useChartOption, { getThemeColor } from '@/hooks/chart-option';

  const props = defineProps<{
    // 每小时用量
    values: number[];
    // 横轴刻度文案，对应 0 / 6 / 12 / 18 / 23 点
    labels: string[];
  }>();

  // 标签只落在 5 个时间点上，其余柱子留空
  const categoryAxis = computed(() => {
    const ticks = [0, 6, 12, 18, 23];
    return props.values.map((_, index) => {
      const tick = ticks.indexOf(index);
      return tick >= 0 ? props.labels[tick] : '';
    });
  });

  const { chartOption } = useChartOption((isDark) => {
    // 柱色取主题主色，暗色下提亮透明度保证可见度
    const primary = getThemeColor('--primary-6');
    return {
      grid: { left: 26, right: 26, top: 8, bottom: 24 },
      tooltip: { show: false },
      xAxis: {
        type: 'category',
        data: categoryAxis.value,
        axisLine: { show: false },
        axisTick: { show: false },
        axisLabel: {
          interval: 0,
          // 卡片变窄时自动隐藏会重叠的刻度
          hideOverlap: true,
          color: getThemeColor('--color-text-3'),
          fontSize: 11,
        },
      },
      yAxis: { type: 'value', show: false },
      series: [
        {
          type: 'bar',
          data: props.values,
          barWidth: '58%',
          itemStyle: {
            color: `rgba(${primary}, ${isDark ? 0.5 : 0.28})`,
            borderRadius: [2, 2, 0, 0],
          },
        },
      ],
    };
  });
</script>

<style scoped lang="less">
  .token-chart {
    width: 100%;
  }
</style>
