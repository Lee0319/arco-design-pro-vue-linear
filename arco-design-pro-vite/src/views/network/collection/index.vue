<template>
  <div class="container container-fill">
    <a-card class="general-card">
      <page-header
        :title="t('networkCollection.title')"
        :subtitle="t('networkCollection.desc')"
        :show-back="false"
      />

      <realtime-query
        search-key="keyword"
        :search-placeholder="t('networkCollection.searchPlaceholder')"
        :show-tabs="false"
        :show-actions="false"
        :filters="filterFields"
        @search="handleSearch"
      />

      <a-table
        row-key="id"
        :data="rows"
        :columns="columns"
        :pagination="false"
        :bordered="false"
        size="medium"
        :scroll="{ x: 1080 }"
      >
        <template #protocol="{ record }">
          <a-tag :color="protocolColor(record.protocol)" size="small">
            {{ t(`networkCollection.protocol.${record.protocol}`) }}
          </a-tag>
        </template>
        <template #status="{ record }">
          <a-space :size="12">
            <a-badge
              :status="statusBadge(record.status)"
              :text="t(`networkCollection.status.${record.status}`)"
            />
            <a-switch
              :checked="record.status !== 'stopped'"
              :disabled="record.status === 'error'"
              @change="handleToggle(record, Boolean($event))"
            />
          </a-space>
        </template>
      </a-table>
    </a-card>
  </div>
</template>

<script lang="ts" setup>
import { computed, ref } from 'vue';
import { Message } from '@arco-design/web-vue';
import { useI18n } from 'vue-i18n';
import type { TableColumnData } from '@arco-design/web-vue/es/table/interface';
import PageHeader from '@/components/business/page-header.vue';
import RealtimeQuery from '@/components/business/realtime-query.vue';
import type { QueryFilterField } from '@/components/business/types';
import { COLLECT_TASKS, type CollectProtocol, type CollectStatus, type CollectTask } from './mock';

const { t } = useI18n();

const keyword = ref('');
const protocolFilter = ref('');
const statusFilter = ref('');

const taskList = ref<CollectTask[]>(COLLECT_TASKS.map((item) => ({ ...item })));

const protocolOptions = computed(() =>
  (['snmp', 'netflow', 'telemetry', 'cli'] as const).map((value) => ({
    label: t(`networkCollection.protocol.${value}`),
    value,
  }))
);

const statusOptions = computed(() =>
  (['running', 'stopped', 'error'] as const).map((value) => ({
    label: t(`networkCollection.status.${value}`),
    value,
  }))
);

const filterFields = computed<QueryFilterField[]>(() => [
  { key: 'protocol', label: t('networkCollection.filter.protocol'), type: 'select', options: protocolOptions.value },
  { key: 'status', label: t('networkCollection.filter.status'), type: 'select', options: statusOptions.value },
]);

const protocolMap: Record<CollectProtocol, { color: string }> = {
  snmp: { color: 'blue' },
  netflow: { color: 'green' },
  telemetry: { color: 'purple' },
  cli: { color: 'orange' },
};

const statusMap: Record<CollectStatus, { badge: 'success' | 'normal' | 'danger' }> = {
  running: { badge: 'success' },
  stopped: { badge: 'normal' },
  error: { badge: 'danger' },
};

const protocolColor = (protocol: CollectProtocol) => protocolMap[protocol].color;
const statusBadge = (status: CollectStatus) => statusMap[status].badge;

const handleSearch = (values: Record<string, any>) => {
  keyword.value = String(values.keyword ?? '');
  protocolFilter.value = String(values.protocol ?? '');
  statusFilter.value = String(values.status ?? '');
};

const rows = computed(() =>
  taskList.value.filter((item) => {
    const kw = keyword.value.trim().toLowerCase();
    if (kw && ![item.name, item.target].some((f) => f.toLowerCase().includes(kw))) {
      return false;
    }
    if (protocolFilter.value && item.protocol !== protocolFilter.value) return false;
    if (statusFilter.value && item.status !== statusFilter.value) return false;
    return true;
  })
);

const handleToggle = (record: CollectTask, checked: boolean) => {
  const target = taskList.value.find((item) => item.id === record.id);
  if (!target) return;
  target.status = checked ? 'running' : 'stopped';
  Message.success(
    checked ? t('networkCollection.start.success') : t('networkCollection.stop.success')
  );
};

const columns = computed<TableColumnData[]>(() => [
  { title: t('networkCollection.columns.name'), dataIndex: 'name', width: 200, ellipsis: true, fixed: 'left' },
  { title: t('networkCollection.columns.target'), dataIndex: 'target', width: 240, ellipsis: true },
  { title: t('networkCollection.columns.protocol'), dataIndex: 'protocol', slotName: 'protocol', width: 120 },
  { title: t('networkCollection.columns.interval'), dataIndex: 'interval', width: 120 },
  { title: t('networkCollection.columns.lastRun'), dataIndex: 'lastRun', width: 168, ellipsis: true },
  { title: t('networkCollection.columns.status'), dataIndex: 'status', slotName: 'status', width: 220 },
]);
</script>

<script lang="ts">
export default {
  name: 'NetworkCollection',
};
</script>
