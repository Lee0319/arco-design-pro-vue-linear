<template>
  <a-card
    class="general-card"
    :title="$t('multiDAnalysis.card.title.userActions')"
  >
    <Chart height="122px" :option="chartOption" />
  </a-card>
</template>

<script lang="ts" setup>
  import useChartOption, { getThemeColor } from '@/hooks/chart-option';
  import { ToolTipFormatterParams } from '@/types/echarts';

  const { chartOption } = useChartOption((isDark) => {
    return {
      grid: {
        left: 44,
        right: 20,
        top: 0,
        bottom: 20,
      },
      xAxis: {
        type: 'value',
        axisLabel: {
          show: true,
          formatter(value: number, idx: number) {
            if (idx === 0) return String(value);
            return `${Number(value) / 1000}k`;
          },
        },
        splitLine: {
          lineStyle: {
            color: getThemeColor('--color-border-2'),
          },
        },
      },
      yAxis: {
        type: 'category',
        data: ['点赞量', '评论量', '分享量'],
        axisLabel: {
          show: true,
          color: getThemeColor('--color-text-3'),
        },
        axisTick: {
          show: true,
          length: 2,
          lineStyle: {
            color: getThemeColor('--color-border-2'),
          },
          alignWithLabel: true,
        },
        axisLine: {
          lineStyle: {
            color: isDark ? '#484849' : '#A9AEB8',
          },
        },
      },
      tooltip: {
        show: true,
        trigger: 'axis',
        axisPointer: {
          lineStyle: {
            color: getThemeColor('--color-text-3'),
            width: 1,
          },
        },
        className: 'echarts-tooltip-diy',
        // 默认 formatter 会给「名称/数值」写死灰色内联色，
        // 单条数据用 content-single 单行结构（名称 text-2、数值 text-1）
        formatter(params) {
          const [firstElement] = params as ToolTipFormatterParams[];
          return `<div>
            <div class="content-single">
              <p>
                <span style="background-color: ${
                  firstElement.color
                }" class="tooltip-item-icon"></span>
                <span>${firstElement.axisValueLabel}</span>
              </p>
              <span class="tooltip-value">${Number(
                firstElement.value
              ).toLocaleString()}</span>
            </div>
          </div>`;
        },
      },
      series: [
        {
          data: [1033, 1244, 1520],
          type: 'bar',
          barWidth: 7,
          itemStyle: {
            color: '#4086FF',
            borderRadius: 4,
          },
        },
      ],
    };
  });
</script>

<style scoped lang="less"></style>
