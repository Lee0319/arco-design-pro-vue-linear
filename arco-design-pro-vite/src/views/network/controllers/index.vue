<template>
  <div class="container container-fill">
    <a-card class="general-card">
      <page-header
        :title="t('networkControllers.title')"
        :subtitle="t('networkControllers.desc')"
        :show-back="false"
      />

      <a-space direction="vertical" fill :size="16">
        <a-grid class="metric-grid" :cols="24" :col-gap="16" :row-gap="16">
          <a-grid-item
            v-for="item in metrics"
            :key="item.key"
            :span="{ xs: 24, sm: 12, md: 8, lg: 6, xl: 6 }"
          >
            <metric-card v-bind="item" />
          </a-grid-item>
        </a-grid>

        <div class="table-section">
          <table-toolbar @refresh="refresh">
            <template #title>
              {{ t('networkControllers.node.title') }}
            </template>
          </table-toolbar>

          <a-table
            row-key="id"
            :data="nodes"
            :columns="columns"
            :pagination="false"
            :bordered="false"
            size="medium"
            :scroll="{ x: 980 }"
          >
            <template #role="{ record }">
              {{ t(`networkControllers.role.${record.role}`) }}
            </template>
            <template #status="{ record }">
              <a-badge
                :status="statusBadge(record.status)"
                :text="t(`networkControllers.status.${record.status}`)"
              />
            </template>
            <template #utilization="{ record }">
              <progress-cell :percent="record.utilization" />
            </template>
            <template #operations="{ record }">
              <a-space class="cell-ops" :size="0">
                <a-button type="text" size="medium" @click="openDetail(record)">
                  {{ t('networkControllers.actions.detail') }}
                </a-button>
              </a-space>
            </template>
          </a-table>
        </div>
      </a-space>
    </a-card>

    <detail-modal
      v-model:visible="detailVisible"
      :title="t('networkControllers.detail.title')"
    >
      <a-descriptions
        :data="detailFields"
        layout="inline-horizontal"
        :column="{ xs: 1, sm: 2 }"
      />
    </detail-modal>
  </div>
</template>

<script lang="ts" setup>
  import { computed, ref } from 'vue';
  import { useI18n } from 'vue-i18n';
  import type { TableColumnData } from '@arco-design/web-vue/es/table/interface';
  import PageHeader from '@/components/business/page-header.vue';
  import MetricCard from '@/components/business/metric-card.vue';
  import DetailModal from '@/components/business/detail-modal.vue';
  import ProgressCell from '@/components/business/progress-cell.vue';
  import TableToolbar from '@/components/business/table-toolbar.vue';
  import {
    CONTROLLER_METRICS,
    CONTROLLER_NODES,
    type ControllerNode,
    type ControllerStatus,
  } from './mock';

  const { t } = useI18n();

  const nodes = ref<ControllerNode[]>(
    CONTROLLER_NODES.map((item) => ({ ...item }))
  );

  const metrics = computed(() =>
    CONTROLLER_METRICS.map((item) => ({
      key: item.key,
      label: t(`networkControllers.metric.${item.key}`),
      value: item.value,
      precision: item.precision,
      suffix: item.suffix,
      points: item.points,
    }))
  );

  const statusMap: Record<
    ControllerStatus,
    { badge: 'success' | 'warning' | 'normal' }
  > = {
    online: { badge: 'success' },
    standby: { badge: 'warning' },
    offline: { badge: 'normal' },
  };

  const statusBadge = (status: ControllerStatus) => statusMap[status].badge;

  const detailVisible = ref(false);
  const detailNode = ref<ControllerNode>();
  const detailFields = computed(() => {
    const n = detailNode.value;
    if (!n) return [];
    return [
      { label: t('networkControllers.columns.name'), value: n.name },
      { label: t('networkControllers.columns.ip'), value: n.ip },
      {
        label: t('networkControllers.columns.role'),
        value: t(`networkControllers.role.${n.role}`),
      },
      {
        label: t('networkControllers.columns.status'),
        value: t(`networkControllers.status.${n.status}`),
      },
      {
        label: t('networkControllers.columns.utilization'),
        value: `${n.utilization}%`,
      },
      { label: t('networkControllers.columns.heartbeat'), value: n.heartbeat },
    ];
  });

  const openDetail = (record: ControllerNode) => {
    detailNode.value = record;
    detailVisible.value = true;
  };

  const refresh = () => undefined;

  const columns = computed<TableColumnData[]>(() => [
    {
      title: t('networkControllers.columns.name'),
      dataIndex: 'name',
      width: 180,
      ellipsis: true,
      fixed: 'left',
    },
    {
      title: t('networkControllers.columns.role'),
      dataIndex: 'role',
      slotName: 'role',
      width: 100,
    },
    {
      title: t('networkControllers.columns.ip'),
      dataIndex: 'ip',
      width: 130,
      ellipsis: true,
    },
    {
      title: t('networkControllers.columns.status'),
      dataIndex: 'status',
      slotName: 'status',
      width: 110,
    },
    {
      title: t('networkControllers.columns.utilization'),
      dataIndex: 'utilization',
      slotName: 'utilization',
      width: 160,
    },
    {
      title: t('networkControllers.columns.heartbeat'),
      dataIndex: 'heartbeat',
      width: 168,
      ellipsis: true,
    },
    {
      title: t('networkControllers.columns.operations'),
      dataIndex: 'operations',
      slotName: 'operations',
      width: 100,
      fixed: 'right',
    },
  ]);
</script>

<script lang="ts">
  export default {
    name: 'NetworkControllers',
  };
</script>

<style scoped lang="less">
  .metric-grid {
    gap: 16px !important;
  }

  .table-section {
    padding: 12px 0 0;
  }
</style>
