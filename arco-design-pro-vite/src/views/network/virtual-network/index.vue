<template>
  <div class="container container-fill">
    <a-card class="general-card">
      <page-header
        :title="t('networkVirtualNetwork.title')"
        :subtitle="t('networkVirtualNetwork.desc')"
        :show-back="false"
      />

      <realtime-query
        search-key="keyword"
        :search-placeholder="t('networkVirtualNetwork.searchPlaceholder')"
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
        :scroll="{ x: 1020 }"
      >
        <template #status="{ record }">
          <a-badge
            :status="statusBadge(record.status)"
            :text="t(`networkVirtualNetwork.status.${record.status}`)"
          />
        </template>
        <template #operations="{ record }">
          <a-space class="cell-ops" :size="0">
            <a-button type="text" size="medium" @click="openDetail(record)">
              {{ t('networkVirtualNetwork.actions.detail') }}
            </a-button>
          </a-space>
        </template>
      </a-table>
    </a-card>

    <detail-modal
      v-model:visible="detailVisible"
      :title="t('networkVirtualNetwork.detail.title')"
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
import { VNET_LIST, type VirtualNetwork, type VnetStatus } from './mock';

const { t } = useI18n();

const keyword = ref('');
const statusFilter = ref('');

const vnetList = ref<VirtualNetwork[]>(VNET_LIST.map((item) => ({ ...item })));

const statusOptions = computed(() =>
  (['active', 'idle'] as const).map((value) => ({
    label: t(`networkVirtualNetwork.status.${value}`),
    value,
  }))
);

const filterFields = computed<QueryFilterField[]>(() => [
  { key: 'status', label: t('networkVirtualNetwork.filter.status'), type: 'select', options: statusOptions.value },
]);

const statusMap: Record<VnetStatus, { badge: 'success' | 'normal' }> = {
  active: { badge: 'success' },
  idle: { badge: 'normal' },
};

const statusBadge = (status: VnetStatus) => statusMap[status].badge;

const handleSearch = (values: Record<string, any>) => {
  keyword.value = String(values.keyword ?? '');
  statusFilter.value = String(values.status ?? '');
};

const rows = computed(() =>
  vnetList.value.filter((item) => {
    const kw = keyword.value.trim().toLowerCase();
    if (kw && ![item.name, item.cidr].some((f) => f.toLowerCase().includes(kw))) {
      return false;
    }
    if (statusFilter.value && item.status !== statusFilter.value) return false;
    return true;
  })
);

const detailVisible = ref(false);
const detailVnet = ref<VirtualNetwork>();
const detailFields = computed(() => {
  const v = detailVnet.value;
  if (!v) return [];
  return [
    { label: t('networkVirtualNetwork.columns.name'), value: v.name },
    { label: t('networkVirtualNetwork.columns.cidr'), value: v.cidr },
    { label: t('networkVirtualNetwork.columns.subnets'), value: String(v.subnets) },
    { label: t('networkVirtualNetwork.columns.securityGroups'), value: String(v.securityGroups) },
    { label: t('networkVirtualNetwork.columns.instances'), value: String(v.instances) },
    { label: t('networkVirtualNetwork.columns.status'), value: t(`networkVirtualNetwork.status.${v.status}`) },
  ];
});

const openDetail = (record: VirtualNetwork) => {
  detailVnet.value = record;
  detailVisible.value = true;
};

const columns = computed<TableColumnData[]>(() => [
  { title: t('networkVirtualNetwork.columns.name'), dataIndex: 'name', width: 220, ellipsis: true, fixed: 'left' },
  { title: t('networkVirtualNetwork.columns.cidr'), dataIndex: 'cidr', width: 160, ellipsis: true },
  { title: t('networkVirtualNetwork.columns.subnets'), dataIndex: 'subnets', width: 100, align: 'right' },
  { title: t('networkVirtualNetwork.columns.securityGroups'), dataIndex: 'securityGroups', width: 110, align: 'right' },
  { title: t('networkVirtualNetwork.columns.instances'), dataIndex: 'instances', width: 100, align: 'right' },
  { title: t('networkVirtualNetwork.columns.status'), dataIndex: 'status', slotName: 'status', width: 110 },
  { title: t('networkVirtualNetwork.columns.operations'), slotName: 'operations', width: 100, fixed: 'right' },
]);
</script>

<script lang="ts">
export default {
  name: 'NetworkVirtualNetwork',
};
</script>
