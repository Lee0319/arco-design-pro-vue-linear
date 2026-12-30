<template>
  <div class="container container-fill">
    <a-card class="general-card">
      <page-header
        :title="t('networkPolicy.title')"
        :subtitle="t('networkPolicy.desc')"
        :show-back="false"
      />

      <realtime-query
        search-key="keyword"
        :search-placeholder="t('networkPolicy.searchPlaceholder')"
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
        :scroll="{ x: 1180 }"
      >
        <template #type="{ record }">
          <a-tag :color="typeColor(record.type)" size="small">
            {{ t(`networkPolicy.type.${record.type}`) }}
          </a-tag>
        </template>
        <template #status="{ record }">
          <a-badge
            :status="statusBadge(record.status)"
            :text="t(`networkPolicy.status.${record.status}`)"
          />
        </template>
        <template #operations="{ record }">
          <a-space class="cell-ops" :size="0">
            <a-button type="text" size="medium" @click="openDetail(record)">
              {{ t('networkPolicy.actions.detail') }}
            </a-button>
          </a-space>
        </template>
      </a-table>
    </a-card>

    <detail-modal
      v-model:visible="detailVisible"
      :title="t('networkPolicy.detail.title')"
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
import DetailModal from '@/components/business/detail-modal.vue';
import type { QueryFilterField } from '@/components/business/types';
import { POLICY_LIST, type PolicyItem, type PolicyStatus, type PolicyType } from './mock';

const { t } = useI18n();

const keyword = ref('');
const typeFilter = ref('');
const statusFilter = ref('');

const policyList = ref<PolicyItem[]>(POLICY_LIST.map((item) => ({ ...item })));

const typeOptions = computed(() =>
  (['qos', 'security', 'route', 'lb'] as const).map((value) => ({
    label: t(`networkPolicy.type.${value}`),
    value,
  }))
);

const statusOptions = computed(() =>
  (['enabled', 'disabled'] as const).map((value) => ({
    label: t(`networkPolicy.status.${value}`),
    value,
  }))
);

const filterFields = computed<QueryFilterField[]>(() => [
  { key: 'type', label: t('networkPolicy.filter.type'), type: 'select', options: typeOptions.value },
  { key: 'status', label: t('networkPolicy.filter.status'), type: 'select', options: statusOptions.value },
]);

const typeMap: Record<PolicyType, { color: string }> = {
  qos: { color: 'blue' },
  security: { color: 'red' },
  route: { color: 'green' },
  lb: { color: 'purple' },
};

const statusMap: Record<PolicyStatus, { badge: 'success' | 'normal' }> = {
  enabled: { badge: 'success' },
  disabled: { badge: 'normal' },
};

const typeColor = (type: PolicyType) => typeMap[type].color;
const statusBadge = (status: PolicyStatus) => statusMap[status].badge;

const handleSearch = (values: Record<string, any>) => {
  keyword.value = String(values.keyword ?? '');
  typeFilter.value = String(values.type ?? '');
  statusFilter.value = String(values.status ?? '');
};

const rows = computed(() =>
  policyList.value.filter((item) => {
    const kw = keyword.value.trim().toLowerCase();
    if (kw && ![item.name, item.match].some((f) => f.toLowerCase().includes(kw))) {
      return false;
    }
    if (typeFilter.value && item.type !== typeFilter.value) return false;
    if (statusFilter.value && item.status !== statusFilter.value) return false;
    return true;
  })
);

const detailVisible = ref(false);
const detailPolicy = ref<PolicyItem>();
const detailFields = computed(() => {
  const p = detailPolicy.value;
  if (!p) return [];
  return [
    { label: t('networkPolicy.columns.name'), value: p.name },
    { label: t('networkPolicy.columns.type'), value: t(`networkPolicy.type.${p.type}`) },
    { label: t('networkPolicy.columns.match'), value: p.match },
    { label: t('networkPolicy.columns.priority'), value: String(p.priority) },
    { label: t('networkPolicy.columns.status'), value: t(`networkPolicy.status.${p.status}`) },
    { label: t('networkPolicy.columns.hitCount'), value: String(p.hitCount) },
    { label: t('networkPolicy.columns.lastHit'), value: p.lastHit },
  ];
});

const openDetail = (record: PolicyItem) => {
  detailPolicy.value = record;
  detailVisible.value = true;
};

const columns = computed<TableColumnData[]>(() => [
  { title: t('networkPolicy.columns.name'), dataIndex: 'name', width: 220, ellipsis: true, fixed: 'left' },
  { title: t('networkPolicy.columns.type'), dataIndex: 'type', slotName: 'type', width: 110 },
  { title: t('networkPolicy.columns.match'), dataIndex: 'match', width: 280, ellipsis: true },
  { title: t('networkPolicy.columns.priority'), dataIndex: 'priority', width: 90, align: 'right' },
  { title: t('networkPolicy.columns.status'), dataIndex: 'status', slotName: 'status', width: 100 },
  { title: t('networkPolicy.columns.hitCount'), dataIndex: 'hitCount', width: 100, align: 'right' },
  { title: t('networkPolicy.columns.lastHit'), dataIndex: 'lastHit', width: 168, ellipsis: true },
  { title: t('networkPolicy.columns.operations'), slotName: 'operations', width: 100, fixed: 'right' },
]);
</script>

<script lang="ts">
export default {
  name: 'NetworkPolicy',
};
</script>
