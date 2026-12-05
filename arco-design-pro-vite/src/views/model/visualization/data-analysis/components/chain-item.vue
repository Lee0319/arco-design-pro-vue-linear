<template>
  <a-spin :loading="loading" style="width: 100%">
    <a-card :bordered="false" :style="cardStyle">
      <div class="content-wrap">
        <div class="content">
          <a-statistic
            :title="title"
            :value="renderData.count"
            :value-from="0"
            animation
            show-group-separator
          />
          <div class="desc">
            <a-typography-text type="secondary" class="label">
              {{ $t('dataAnalysis.card.yesterday') }}
            </a-typography-text>
            <a-typography-text type="danger">
              {{ renderData.growth }}
              <icon-arrow-rise />
            </a-typography-text>
          </div>
        </div>
        <div class="chart" :class="{ 'chart-pie': chartType === 'pie' }">
          <Chart v-if="!loading" :option="chartOption" />
        </div>
      </div>
    </a-card>
  </a-spin>
</template>

<script lang="ts" setup>
  import { computed, ref, PropType, CSSProperties } from 'vue';
  import useLoading from '@/hooks/loading';
  import {
    queryPublicOpinionAnalysis,
    PublicOpinionAnalysis,
    PublicOpinionAnalysisRes,
  } from '@/api/visualization';
  import useChartOption, { getThemeColor } from '@/hooks/chart-option';
  import { ToolTipFormatterParams } from '@/types/echarts';

  const barChartOptionsFactory = () => {
    const data = ref<any>([]);
    const { chartOption } = useChartOption(() => {
      return {
        grid: {
          left: 0,
          right: 0,
          top: 10,
          bottom: 0,
        },
        xAxis: {
          type: 'category',
          show: false,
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
                  <span>${firstElement.seriesName}</span>
                </p>
                <span class="tooltip-value">${Number(
                  firstElement.value
                ).toLocaleString()}</span>
              </div>
            </div>`;
          },
        },
        series: {
          name: 'total',
          // 显式 .value：computed 不做深度响应式包装，
          // 直接传 ref 会被 ECharts 当成非法数据导致图表空白
          data: data.value,
          type: 'bar',
          barWidth: 7,
          itemStyle: {
            borderRadius: 2,
          },
        },
      };
    });
    return {
      data,
      chartOption,
    };
  };

  const lineChartOptionsFactory = () => {
    const data = ref<number[][]>([[], []]);
    const { chartOption } = useChartOption(() => {
      return {
        grid: {
          left: 0,
          right: 0,
          top: 10,
          bottom: 0,
        },
        xAxis: {
          type: 'category',
          show: false,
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
          // 默认 formatter 会给「名称/数值」写死灰色内联色；
          // 多序列也不需要内层背景，content-single 逐行堆叠，保持单层气泡
          formatter(params) {
            const items = params as ToolTipFormatterParams[];
            return `<div>
              ${items
                .map(
                  (el) => `<div class="content-single">
                <p>
                  <span style="background-color: ${
                    el.color
                  }" class="tooltip-item-icon"></span>
                  <span>${el.seriesName}</span>
                </p>
                <span class="tooltip-value">${Number(
                  el.value
                ).toLocaleString()}</span>
              </div>`
                )
                .join('')}
            </div>`;
          },
        },
        series: [
          {
            name: '2001',
            data: data.value[0],
            type: 'line',
            showSymbol: false,
            smooth: true,
            lineStyle: {
              color: '#165DFF',
              width: 2,
            },
            // 曲面填充：系列色自上而下 45% → 2% 的半透明渐变
            areaStyle: {
              color: {
                type: 'linear',
                x: 0,
                y: 0,
                x2: 0,
                y2: 1,
                colorStops: [
                  { offset: 0, color: 'rgba(22, 93, 255, 0.45)' },
                  { offset: 1, color: 'rgba(22, 93, 255, 0.02)' },
                ],
              },
            },
          },
          {
            name: '2002',
            data: data.value[1],
            type: 'line',
            showSymbol: false,
            smooth: true,
            lineStyle: {
              color: '#6AA1FF',
              width: 2,
            },
            // 曲面填充：系列色自上而下 45% → 2% 的半透明渐变
            areaStyle: {
              color: {
                type: 'linear',
                x: 0,
                y: 0,
                x2: 0,
                y2: 1,
                colorStops: [
                  { offset: 0, color: 'rgba(106, 161, 255, 0.45)' },
                  { offset: 1, color: 'rgba(106, 161, 255, 0.02)' },
                ],
              },
            },
          },
        ],
      };
    });
    return {
      data,
      chartOption,
    };
  };

  const pieChartOptionsFactory = () => {
    const data = ref<any>([]);
    const { chartOption } = useChartOption(() => {
      return {
        grid: {
          left: 0,
          right: 0,
          top: 0,
          bottom: 0,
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
        series: [
          {
            name: '总计',
            type: 'pie',
            // 环心/半径均为百分比：画布 100px 宽时直径 83px（min 90px÷2×92.2%×2）；
            // 视口变窄、画布收缩时环等比缩小，居中不变，永不换行
            center: ['50%', '50%'],
            radius: ['65.9%', '92.2%'],
            label: {
              show: false,
            },
            // 显式 .value：直接传 ref 会被 ECharts 当成非法数据导致图表空白
            data: data.value,
          },
        ],
      };
    });
    return {
      data,
      chartOption,
    };
  };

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
    cardStyle: {
      type: Object as PropType<CSSProperties>,
      default: () => {
        return {};
      },
    },
  });

  const { loading, setLoading } = useLoading(true);
  const { chartOption: lineChartOption, data: lineData } =
    lineChartOptionsFactory();
  const { chartOption: barChartOption, data: barData } =
    barChartOptionsFactory();
  const { chartOption: pieChartOption, data: pieData } =
    pieChartOptionsFactory();
  const renderData = ref<PublicOpinionAnalysisRes>({
    count: 0,
    growth: 0,
    chartData: [],
  });
  // chartOption 按卡片类型直接派发自工厂 computed（而非一次性快照）：
  // 工厂 computed 依赖 isDark，主题切换后 getThemeColor 重读 token，
  // 图例文字等颜色才能同步刷新为当前主题的 text-2
  const chartOption = computed(() => {
    if (props.chartType === 'bar') {
      return barChartOption.value;
    }
    if (props.chartType === 'line') {
      return lineChartOption.value;
    }
    return pieChartOption.value;
  });
  const fetchData = async (params: PublicOpinionAnalysis) => {
    try {
      const { data } = await queryPublicOpinionAnalysis(params);
      renderData.value = data;
      const { chartData } = data;
      if (props.chartType === 'bar') {
        chartData.forEach((el, idx) => {
          barData.value.push({
            value: el.y,
            itemStyle: {
              color: idx % 2 ? '#2CAB40' : '#86DF6C',
            },
          });
        });
      } else if (props.chartType === 'line') {
        chartData.forEach((el) => {
          if (el.name === '2021') {
            lineData.value[0].push(el.y);
          } else {
            lineData.value[1].push(el.y);
          }
        });
      } else {
        chartData.forEach((el) => {
          pieData.value.push(el);
        });
      }
    } catch (err) {
      // you can report use errorHandler or other
    } finally {
      setLoading(false);
    }
  };
  fetchData({ quota: props.quota });
</script>

<style scoped lang="less">
  :deep(.arco-card) {
    border-radius: 8px;
  }
  :deep(.arco-card-body) {
    width: 100%;
    height: 134px;
    padding: 0;
  }
  .content-wrap {
    width: 100%;
    padding: 16px;
    white-space: nowrap;
  }
  :deep(.content) {
    float: left;
    width: 108px;
    height: 102px;
  }
  :deep(.arco-statistic) {
    .arco-statistic-title {
      font-size: 16px;
      font-weight: bold;
      white-space: nowrap;
    }
    .arco-statistic-content {
      margin-top: 10px;
    }
  }

  .chart {
    float: right;
    width: calc(100% - 108px);
    height: 90px;
    vertical-align: bottom;
  }

  // 饼图卡片：图例已移除，容器宽度固定为环形图直径 83px + 两侧留白，
  // float: right 使环形图在卡片上靠右对齐
  .chart-pie {
    width: 100px;
    // 卡片过窄时容器随可用空间收缩（环按百分比等比缩小），避免换行掉到下一行
    max-width: calc(100% - 108px);
    // 卡体高 134px，环容器 90px，垂直居中需顶部留白 22px（原 padding 16px + 6px）
    margin-top: 6px;
  }

  .label {
    padding-right: 8px;
    font-size: 12px;
  }
</style>
