<template>
  <a-spin :loading="loading" style="width: 100%">
    <a-card
      class="general-card"
      :title="title"
      :header-style="{ paddingBottom: '0' }"
    >
      <div class="content">
        <a-statistic
          :value="count"
          :show-group-separator="true"
          :value-from="0"
          animation
        />
        <a-typography-text
          class="percent-text"
          :type="isUp ? 'danger' : 'success'"
        >
          {{ growth }}%
          <icon-arrow-rise v-if="isUp" />
          <icon-arrow-fall v-else />
        </a-typography-text>
      </div>
      <div class="chart">
        <Chart :option="chartOption" />
      </div>
    </a-card>
  </a-spin>
</template>

<script lang="ts" setup>
  import { computed, ref } from 'vue';
  import useLoading from '@/hooks/loading';
  import { queryDataChainGrowth, DataChainGrowth } from '@/api/visualization';
  import useChartOption, { getThemeColor } from '@/hooks/chart-option';
  import { ToolTipFormatterParams } from '@/types/echarts';

  const props = defineProps({
    title: {
      type: String,
      default: '',
    },
    quota: {
      type: String,
      default: '',
    },
    chartType: {
      type: String,
      default: '',
    },
  });
  const { loading, setLoading } = useLoading(true);
  const count = ref(0);
  const growth = ref(100);
  const isUp = computed(() => growth.value > 50);
  const chartData = ref<any>([]);
  const { chartOption } = useChartOption(() => {
    return {
      grid: {
        // 柱状图两侧各留半个柱宽（7px 的一半），首尾柱子才不会被画布边缘截断
        left: props.chartType === 'bar' ? 4 : 0,
        right: props.chartType === 'bar' ? 4 : 0,
        top: 0,
        bottom: 0,
      },
      xAxis: {
        type: 'category',
        show: false,
        // 四种图表统一贴住画布两端，避免边界半格留白随卡片宽度等比放大
        boundaryGap: false,
      },
      yAxis: {
        show: false,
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
        // '{c}' 输出的裸文字只会继承容器基色（text-2），
        // 数值改挂 .tooltip-value，与其他图表一致（text-1 加粗）
        formatter(params) {
          const [firstElement] = params as ToolTipFormatterParams[];
          return `<span class="tooltip-value">${Number(
            firstElement.value
          ).toLocaleString()}</span>`;
        },
      },
      series: [
        {
          data: chartData.value,
          ...(props.chartType === 'bar'
            ? {
                type: 'bar',
                barWidth: 7,
                barGap: '0',
              }
            : {
                type: 'line',
                showSymbol: false,
                smooth: true,
                lineStyle: {
                  color: '#4080FF',
                },
                // 曲面填充：系列色自上而下 25% → 1% 的半透明渐变
                areaStyle: {
                  color: {
                    type: 'linear',
                    x: 0,
                    y: 0,
                    x2: 0,
                    y2: 1,
                    colorStops: [
                      { offset: 0, color: 'rgba(64, 128, 255, 0.25)' },
                      { offset: 1, color: 'rgba(64, 128, 255, 0.01)' },
                    ],
                  },
                },
              }),
        },
      ],
    };
  });
  const fetchData = async (params: DataChainGrowth) => {
    try {
      const { data } = await queryDataChainGrowth(params);
      const { chartData: resChartData } = data;
      count.value = data.count;
      growth.value = data.growth;
      resChartData.data.value.forEach((el, idx) => {
        if (props.chartType === 'bar') {
          chartData.value.push({
            value: el,
            itemStyle: {
              color: idx % 2 ? '#468DFF' : '#86DF6C',
            },
          });
        } else {
          chartData.value.push(el);
        }
      });
    } catch (err) {
      // you can report use errorHandler or other
    } finally {
      setLoading(false);
    }
  };
  fetchData({ quota: props.quota });
</script>

<style scoped lang="less">
  .general-card {
    min-height: 204px;
  }
  .content {
    display: flex;
    align-items: center;
    width: 100%;
    margin-bottom: 12px;
  }
  .percent-text {
    margin: 0 0 0 8px;
    padding: 12px 0 0 0;
  }
  .chart {
    width: 100%;
    height: 80px;
    vertical-align: bottom;
  }

  .unit {
    padding-left: 8px;
    font-size: 12px;
  }

  .label {
    padding-right: 8px;
    font-size: 12px;
  }
</style>
