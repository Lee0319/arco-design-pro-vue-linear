<template>
  <a-spin :loading="loading" style="width: 100%">
    <a-card
      class="general-card"
      :title="$t('multiDAnalysis.card.title.contentPublishingSource')"
    >
      <Chart style="width: 100%; height: 300px" :option="chartOption" />
    </a-card>
  </a-spin>
</template>

<script lang="ts" setup>
  import useLoading from '@/hooks/loading';
  import useChartOption from '@/hooks/chart-option';
  import { ToolTipFormatterParams } from '@/types/echarts';

  const { chartOption } = useChartOption((isDark) => {
    const graphicElementStyle = {
      textAlign: 'center',
      fill: isDark ? 'rgba(255,255,255,0.7)' : '#4E5969',
      fontSize: 14,
      lineWidth: 10,
      fontWeight: 'bold',
    };
    return {
      legend: {
        left: 'center',
        data: ['UGC原创', '国外网站', '转载文章', '行业报告', '其他'],
        bottom: 0,
        icon: 'circle',
        itemWidth: 8,
        textStyle: {
          color: isDark ? 'rgba(255,255,255,0.7)' : '#4E5969',
        },
        itemStyle: {
          borderWidth: 0,
        },
      },
      tooltip: {
        show: true,
        trigger: 'item',
        className: 'echarts-tooltip-diy',
        // item 触发时 ECharts 会把「悬停扇区的系列色」写成内联 border-color，
        // 显式置空，边框交给 .echarts-tooltip-diy 的主题样式（border-2）
        borderColor: 'transparent',
        borderWidth: 0,
        backgroundColor: 'transparent',
        // 默认 formatter 会给「名称/数值」写死灰色内联色，
        // 单条数据不需要内层背景，用 content-single 单行结构
        formatter(params) {
          const { name, value, color } = params as ToolTipFormatterParams;
          return `<div>
            <div class="content-single">
              <p>
                <span style="background-color: ${color}" class="tooltip-item-icon"></span>
                <span>${name}</span>
              </p>
              <span class="tooltip-value">${Number(
                value
              ).toLocaleString()}</span>
            </div>
          </div>`;
        },
      },
      graphic: {
        elements: [
          {
            type: 'text',
            left: '9.6%',
            top: 'center',
            style: {
              text: '纯文本',
              ...graphicElementStyle,
            },
          },
          {
            type: 'text',
            left: 'center',
            top: 'center',
            style: {
              text: '图文类',
              ...graphicElementStyle,
            },
          },
          {
            type: 'text',
            left: '86.6%',
            top: 'center',
            style: {
              text: '视频类',
              ...graphicElementStyle,
            },
          },
        ],
      },
      series: [
        {
          type: 'pie',
          radius: ['50%', '70%'],
          center: ['11%', '50%'],
          label: {
            formatter: '{d}% ',
            color: isDark ? 'rgba(255, 255, 255, 0.7)' : '#4E5969',
          },
          itemStyle: {
            borderColor: isDark ? '#000' : '#fff',
            borderWidth: 1,
          },
          data: [
            {
              value: [148564],
              name: 'UGC原创',
              itemStyle: {
                color: '#249EFF',
              },
            },
            {
              value: [334271],
              name: '国外网站',
              itemStyle: {
                color: '#846BCE',
              },
            },
            {
              value: [445694],
              name: '转载文章',
              itemStyle: {
                color: '#21CCFF',
              },
            },
            {
              value: [445694],
              name: '行业报告',
              itemStyle: {
                color: '#0E42D2',
              },
            },
            {
              value: [445694],
              name: '其他',
              itemStyle: {
                color: '#86DF6C',
              },
            },
          ],
        },
        {
          type: 'pie',
          radius: ['50%', '70%'],
          center: ['50%', '50%'],
          label: {
            formatter: '{d}% ',
            color: isDark ? 'rgba(255, 255, 255, 0.7)' : '#4E5969',
          },
          itemStyle: {
            borderColor: isDark ? '#000' : '#fff',
            borderWidth: 1,
          },
          data: [
            {
              value: [148564],
              name: 'UGC原创',
              itemStyle: {
                color: '#249EFF',
              },
            },
            {
              value: [334271],
              name: '国外网站',
              itemStyle: {
                color: '#846BCE',
              },
            },
            {
              value: [445694],
              name: '转载文章',
              itemStyle: {
                color: '#21CCFF',
              },
            },
            {
              value: [445694],
              name: '行业报告',
              itemStyle: {
                color: '#0E42D2',
              },
            },
            {
              value: [445694],
              name: '其他',
              itemStyle: {
                color: '#86DF6C',
              },
            },
          ],
        },
        {
          type: 'pie',
          radius: ['50%', '70%'],
          center: ['88%', '50%'],
          label: {
            formatter: '{d}% ',
            color: isDark ? 'rgba(255, 255, 255, 0.7)' : '#4E5969',
          },
          itemStyle: {
            borderColor: isDark ? '#000' : '#fff',
            borderWidth: 1,
          },
          data: [
            {
              value: [148564],
              name: 'UGC原创',
              itemStyle: {
                color: '#249EFF',
              },
            },
            {
              value: [334271],
              name: '国外网站',
              itemStyle: {
                color: '#846BCE',
              },
            },
            {
              value: [445694],
              name: '转载文章',
              itemStyle: {
                color: '#21CCFF',
              },
            },
            {
              value: [445694],
              name: '行业报告',
              itemStyle: {
                color: '#0E42D2',
              },
            },
            {
              value: [445694],
              name: '其他',
              itemStyle: {
                color: '#86DF6C',
              },
            },
          ],
        },
      ],
    };
  });
  const { loading } = useLoading(false);
</script>

<style scoped lang="less"></style>
