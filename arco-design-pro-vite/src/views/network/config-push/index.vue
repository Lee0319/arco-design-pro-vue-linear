<template>
  <div class="container container-fill">
    <a-card class="general-card">
      <page-header
        :title="t('networkConfigPush.title')"
        :subtitle="t('networkConfigPush.desc')"
        :show-back="false"
      />

      <realtime-query
        search-key="keyword"
        :search-placeholder="t('networkConfigPush.searchPlaceholder')"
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
            {{ t(`networkConfigPush.type.${record.type}`) }}
          </a-tag>
        </template>
        <template #status="{ record }">
          <a-badge
            :status="statusBadge(record.status)"
            :text="t(`networkConfigPush.status.${record.status}`)"
          />
        </template>
        <template #operations="{ record }">
          <a-space class="cell-ops" :size="0">
            <a-button
              v-if="record.status === 'pushed'"
              type="text"
              size="medium"
              @click="handleRollback(record)"
            >
              {{ t('networkConfigPush.actions.rollback') }}
            </a-button>
            <a-button
              v-else
              type="text"
              size="medium"
              @click="handlePush(record)"
            >
              {{ t('networkConfigPush.actions.push') }}
            </a-button>
          </a-space>
        </template>
      </a-table>
    </a-card>
  </div>
</template>

<script lang="ts" setup>
import { computed, ref } from 'vue';
import { Message, Modal } from '@arco-design/web-vue';
import { useI18n } from 'vue-i18n';
import type { TableColumnData } from '@arco-design/web-vue/es/table/interface';
import PageHeader from '@/components/business/page-header.vue';
import RealtimeQuery from '@/components/business/realtime-query.vue';
import type { QueryFilterField } from '@/components/business/types';
import { PUSH_RULES, type PushRule, type PushRuleType, type PushStatus } from './mock';

const { t } = useI18n();

const keyword = ref('');
const typeFilter = ref('');
const statusFilter = ref('');

const ruleList = ref<PushRule[]>(PUSH_RULES.map((item) => ({ ...item })));

const typeOptions = computed(() =>
  (['flow', 'acl'] as const).map((value) => ({
    label: t(`networkConfigPush.type.${value}`),
    value,
  }))
);

const statusOptions = computed(() =>
  (['pushed', 'pending', 'failed', 'rolled_back'] as const).map((value) => ({
    label: t(`networkConfigPush.status.${value}`),
    value,
  }))
);

const filterFields = computed<QueryFilterField[]>(() => [
  { key: 'type', label: t('networkConfigPush.filter.type'), type: 'select', options: typeOptions.value },
  { key: 'status', label: t('networkConfigPush.filter.status'), type: 'select', options: statusOptions.value },
]);

const typeMap: Record<PushRuleType, { color: string }> = {
  flow: { color: 'blue' },
  acl: { color: 'orange' },
};

const statusMap: Record<PushStatus, { badge: 'success' | 'processing' | 'danger' | 'normal' }> = {
  pushed: { badge: 'success' },
  pending: { badge: 'processing' },
  failed: { badge: 'danger' },
  rolled_back: { badge: 'normal' },
};

const typeColor = (type: PushRuleType) => typeMap[type].color;
const statusBadge = (status: PushStatus) => statusMap[status].badge;

const handleSearch = (values: Record<string, any>) => {
  keyword.value = String(values.keyword ?? '');
  typeFilter.value = String(values.type ?? '');
  statusFilter.value = String(values.status ?? '');
};

const rows = computed(() =>
  ruleList.value.filter((item) => {
    const kw = keyword.value.trim().toLowerCase();
    if (kw && ![item.name, item.target, item.match].some((f) => f.toLowerCase().includes(kw))) {
      return false;
    }
    if (typeFilter.value && item.type !== typeFilter.value) return false;
    if (statusFilter.value && item.status !== statusFilter.value) return false;
    return true;
  })
);

const formatDateTime = (date: Date) => {
  const pad = (n: number) => `${n}`.padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
};

const handlePush = (record: PushRule) => {
  const target = ruleList.value.find((item) => item.id === record.id);
  if (target) {
    target.status = 'pushed';
    target.lastPush = formatDateTime(new Date());
  }
  Message.success(t('networkConfigPush.push.success'));
};

const handleRollback = (record: PushRule) => {
  Modal.confirm({
    title: t('networkConfigPush.rollback.title'),
    content: t('networkConfigPush.rollback.content'),
    okButtonProps: { type: 'primary' },
    onOk: () => {
      const target = ruleList.value.find((item) => item.id === record.id);
      if (target) {
        target.status = 'rolled_back';
        target.lastPush = formatDateTime(new Date());
      }
      Message.success(t('networkConfigPush.rollback.success'));
    },
  });
};

const columns = computed<TableColumnData[]>(() => [
  { title: t('networkConfigPush.columns.name'), dataIndex: 'name', width: 220, ellipsis: true, fixed: 'left' },
  { title: t('networkConfigPush.columns.type'), dataIndex: 'type', slotName: 'type', width: 100 },
  { title: t('networkConfigPush.columns.target'), dataIndex: 'target', width: 180, ellipsis: true },
  { title: t('networkConfigPush.columns.match'), dataIndex: 'match', width: 260, ellipsis: true },
  { title: t('networkConfigPush.columns.status'), dataIndex: 'status', slotName: 'status', width: 120 },
  { title: t('networkConfigPush.columns.lastPush'), dataIndex: 'lastPush', width: 168, ellipsis: true },
  { title: t('networkConfigPush.columns.operations'), slotName: 'operations', width: 120, fixed: 'right' },
]);
</script>

<script lang="ts">
export default {
  name: 'NetworkConfigPush',
};
</script>
