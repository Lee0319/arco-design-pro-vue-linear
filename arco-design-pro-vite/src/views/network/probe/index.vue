<template>
  <div class="container container-fill">
    <a-card class="general-card">
      <page-header
        :title="t('networkProbe.title')"
        :subtitle="t('networkProbe.desc')"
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

        <div class="query-section">
          <realtime-query
            search-key="keyword"
            :search-placeholder="t('networkProbe.searchPlaceholder')"
            :show-tabs="false"
            :show-actions="false"
            :filters="filterFields"
            @search="handleSearch"
          />
        </div>
      </a-space>

      <a-table
        row-key="id"
        :data="rows"
        :columns="columns"
        :pagination="false"
        :bordered="false"
        size="medium"
        :scroll="{ x: 1020 }"
      >
        <template #type="{ record }">
          <a-tag :color="typeColor(record.type)" size="small">
            {{ t(`networkProbe.type.${record.type}`) }}
          </a-tag>
        </template>
        <template #latency="{ record }"> {{ record.latency }} ms </template>
        <template #loss="{ record }"> {{ record.loss }}% </template>
        <template #status="{ record }">
          <a-badge
            :status="statusBadge(record.status)"
            :text="t(`networkProbe.status.${record.status}`)"
          />
        </template>
        <template #operations="{ record }">
          <a-space class="cell-ops" :size="0">
            <a-button type="text" size="medium" @click="openDetail(record)">
              {{ t('networkProbe.actions.detail') }}
            </a-button>
          </a-space>
        </template>
      </a-table>
    </a-card>

    <detail-modal
      v-model:visible="detailVisible"
      :title="t('networkProbe.detail.title')"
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
  import RealtimeQuery from '@/components/business/realtime-query.vue';
  import MetricCard from '@/components/business/metric-card.vue';
  import DetailModal from '@/components/business/detail-modal.vue';
  import type { QueryFilterField } from '@/components/business/types';
  import {
    PROBE_METRICS,
    PROBE_TARGETS,
    type ProbeStatus,
    type ProbeTarget,
    type ProbeType,
  } from './mock';

  const { t } = useI18n();

  const keyword = ref('');
  const typeFilter = ref('');
  const statusFilter = ref('');

  const probeList = ref<ProbeTarget[]>(
    PROBE_TARGETS.map((item) => ({ ...item }))
  );

  const metrics = computed(() =>
    PROBE_METRICS.map((item) => ({
      key: item.key,
      label: t(`networkProbe.metric.${item.key}`),
      value: item.value,
      precision: item.precision,
      suffix: item.suffix,
      points: item.points,
    }))
  );

  const typeOptions = computed(() =>
    (['ping', 'tcp', 'http', 'traceroute'] as const).map((value) => ({
      label: t(`networkProbe.type.${value}`),
      value,
    }))
  );

  const statusOptions = computed(() =>
    (['normal', 'abnormal', 'timeout'] as const).map((value) => ({
      label: t(`networkProbe.status.${value}`),
      value,
    }))
  );

  const filterFields = computed<QueryFilterField[]>(() => [
    {
      key: 'type',
      label: t('networkProbe.filter.type'),
      type: 'select',
      options: typeOptions.value,
    },
    {
      key: 'status',
      label: t('networkProbe.filter.status'),
      type: 'select',
      options: statusOptions.value,
    },
  ]);

  const typeMap: Record<ProbeType, { color: string }> = {
    ping: { color: 'blue' },
    tcp: { color: 'green' },
    http: { color: 'purple' },
    traceroute: { color: 'orange' },
  };

  const statusMap: Record<
    ProbeStatus,
    { badge: 'success' | 'warning' | 'danger' }
  > = {
    normal: { badge: 'success' },
    abnormal: { badge: 'warning' },
    timeout: { badge: 'danger' },
  };

  const typeColor = (type: ProbeType) => typeMap[type].color;
  const statusBadge = (status: ProbeStatus) => statusMap[status].badge;

  const handleSearch = (values: Record<string, any>) => {
    keyword.value = String(values.keyword ?? '');
    typeFilter.value = String(values.type ?? '');
    statusFilter.value = String(values.status ?? '');
  };

  const rows = computed(() =>
    probeList.value.filter((item) => {
      const kw = keyword.value.trim().toLowerCase();
      if (kw && !item.target.toLowerCase().includes(kw)) return false;
      if (typeFilter.value && item.type !== typeFilter.value) return false;
      if (statusFilter.value && item.status !== statusFilter.value)
        return false;
      return true;
    })
  );

  const detailVisible = ref(false);
  const detailProbe = ref<ProbeTarget>();
  const detailFields = computed(() => {
    const p = detailProbe.value;
    if (!p) return [];
    return [
      { label: t('networkProbe.columns.target'), value: p.target },
      {
        label: t('networkProbe.columns.type'),
        value: t(`networkProbe.type.${p.type}`),
      },
      { label: t('networkProbe.columns.latency'), value: `${p.latency} ms` },
      { label: t('networkProbe.columns.loss'), value: `${p.loss}%` },
      {
        label: t('networkProbe.columns.status'),
        value: t(`networkProbe.status.${p.status}`),
      },
      { label: t('networkProbe.columns.lastCheck'), value: p.lastCheck },
    ];
  });

  const openDetail = (record: ProbeTarget) => {
    detailProbe.value = record;
    detailVisible.value = true;
  };

  const columns = computed<TableColumnData[]>(() => [
    {
      title: t('networkProbe.columns.target'),
      dataIndex: 'target',
      width: 220,
      ellipsis: true,
      fixed: 'left',
    },
    {
      title: t('networkProbe.columns.type'),
      dataIndex: 'type',
      slotName: 'type',
      width: 120,
    },
    {
      title: t('networkProbe.columns.latency'),
      dataIndex: 'latency',
      slotName: 'latency',
      width: 100,
      align: 'right',
    },
    {
      title: t('networkProbe.columns.loss'),
      dataIndex: 'loss',
      slotName: 'loss',
      width: 100,
      align: 'right',
    },
    {
      title: t('networkProbe.columns.status'),
      dataIndex: 'status',
      slotName: 'status',
      width: 110,
    },
    {
      title: t('networkProbe.columns.lastCheck'),
      dataIndex: 'lastCheck',
      width: 168,
      ellipsis: true,
    },
    {
      title: t('networkProbe.columns.operations'),
      slotName: 'operations',
      width: 100,
      fixed: 'right',
    },
  ]);
</script>

<script lang="ts">
  export default {
    name: 'NetworkProbe',
  };
</script>

<style scoped lang="less">
  .metric-grid {
    gap: 16px !important;
  }

  .query-section {
    padding: 12px 0 0;
  }
</style>
