<template>
  <div class="container container-fill">
    <a-card class="general-card">
      <page-header
        :title="t('networkTraffic.title')"
        :subtitle="t('networkTraffic.desc')"
        :show-back="false"
      />

      <a-space direction="vertical" fill :size="16">
        <a-grid class="metric-grid" :cols="24" :col-gap="16" :row-gap="16">
          <a-grid-item
            v-for="item in metrics"
            :key="item.key"
            :span="{ xs: 24, sm: 12, md: 8, lg: 6, xl: 4, xxl: 4 }"
          >
            <metric-card v-bind="item" />
          </a-grid-item>
        </a-grid>

        <div class="table-section">
          <table-toolbar @refresh="refresh">
            <template #title>
              {{ t('networkTraffic.topLinks.title') }}
            </template>
          </table-toolbar>

          <a-table
            row-key="id"
            :data="TOP_LINKS"
            :columns="linkColumns"
            :pagination="false"
            :bordered="false"
            size="medium"
            :scroll="{ x: 860 }"
          >
            <template #link="{ record }">
              <a-space class="device-name" direction="vertical" :size="2" fill>
                <a-typography-text bold>{{ record.link }}</a-typography-text>
                <a-typography-text class="link-sub" type="secondary" ellipsis>
                  {{ record.src }} → {{ record.dst }}
                </a-typography-text>
              </a-space>
            </template>
            <template #utilization="{ record }">
              <progress-cell :percent="record.utilization" />
            </template>
          </a-table>
        </div>
      </a-space>
    </a-card>
  </div>
</template>

<script lang="ts" setup>
  import { computed } from 'vue';
  import { useI18n } from 'vue-i18n';
  import type { TableColumnData } from '@arco-design/web-vue/es/table/interface';
  import PageHeader from '@/components/business/page-header.vue';
  import MetricCard from '@/components/business/metric-card.vue';
  import ProgressCell from '@/components/business/progress-cell.vue';
  import TableToolbar from '@/components/business/table-toolbar.vue';
  import { METRICS, TOP_LINKS } from './mock';

  const { t } = useI18n();

  const metrics = computed(() =>
    METRICS.map((item) => ({
      key: item.key,
      label: t(`networkTraffic.metric.${item.key}`),
      value: item.value,
      precision: item.precision,
      suffix: item.suffix,
      points: item.points,
    }))
  );

  const refresh = () => undefined;

  const linkColumns = computed<TableColumnData[]>(() => [
    {
      title: t('networkTraffic.topLinks.link'),
      dataIndex: 'link',
      slotName: 'link',
      width: 260,
      fixed: 'left',
    },
    {
      title: t('networkTraffic.topLinks.ingress'),
      dataIndex: 'ingress',
      width: 120,
      align: 'right',
    },
    {
      title: t('networkTraffic.topLinks.egress'),
      dataIndex: 'egress',
      width: 120,
      align: 'right',
    },
    {
      title: t('networkTraffic.topLinks.utilization'),
      dataIndex: 'utilization',
      slotName: 'utilization',
      width: 220,
    },
  ]);
</script>

<script lang="ts">
  export default {
    name: 'NetworkTraffic',
  };
</script>

<style scoped lang="less">
  .metric-grid {
    gap: 16px !important;
  }

  .table-section {
    padding: 12px 0 0;
  }

  .device-name.arco-space-vertical {
    row-gap: 2px !important;
  }

  .link-sub {
    font-size: 12px;
    margin: 0;
  }
</style>
