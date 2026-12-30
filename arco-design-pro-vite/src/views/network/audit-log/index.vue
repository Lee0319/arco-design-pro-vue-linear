<template>
  <div class="container container-fill">
    <a-card class="general-card">
      <page-header
        :title="t('networkAuditLog.title')"
        :subtitle="t('networkAuditLog.desc')"
        :show-back="false"
      />

      <realtime-query
        search-key="keyword"
        :search-placeholder="t('networkAuditLog.searchPlaceholder')"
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
        <template #action="{ record }">
          <a-tag :color="actionColor(record.action)" size="small">
            {{ t(`networkAuditLog.action.${record.action}`) }}
          </a-tag>
        </template>
        <template #result="{ record }">
          <a-badge
            :status="resultBadge(record.result)"
            :text="t(`networkAuditLog.result.${record.result}`)"
          />
        </template>
      </a-table>
    </a-card>
  </div>
</template>

<script lang="ts" setup>
import { computed, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import type { TableColumnData } from '@arco-design/web-vue/es/table/interface';
import PageHeader from '@/components/business/page-header.vue';
import RealtimeQuery from '@/components/business/realtime-query.vue';
import type { QueryFilterField } from '@/components/business/types';
import { AUDIT_LOGS, type AuditAction, type AuditLog, type AuditResult } from './mock';

const { t } = useI18n();

const keyword = ref('');
const actionFilter = ref('');

const logList = ref<AuditLog[]>(AUDIT_LOGS.map((item) => ({ ...item })));

const actionOptions = computed(() =>
  (['login', 'config', 'policy', 'ack', 'delete'] as const).map((value) => ({
    label: t(`networkAuditLog.action.${value}`),
    value,
  }))
);

const filterFields = computed<QueryFilterField[]>(() => [
  { key: 'action', label: t('networkAuditLog.filter.action'), type: 'select', options: actionOptions.value },
]);

const actionMap: Record<AuditAction, { color: string }> = {
  login: { color: 'cyan' },
  config: { color: 'blue' },
  policy: { color: 'purple' },
  ack: { color: 'orange' },
  delete: { color: 'red' },
};

const resultMap: Record<AuditResult, { badge: 'success' | 'danger' }> = {
  success: { badge: 'success' },
  failure: { badge: 'danger' },
};

const actionColor = (action: AuditAction) => actionMap[action].color;
const resultBadge = (result: AuditResult) => resultMap[result].badge;

const handleSearch = (values: Record<string, any>) => {
  keyword.value = String(values.keyword ?? '');
  actionFilter.value = String(values.action ?? '');
};

const rows = computed(() =>
  logList.value.filter((item) => {
    const kw = keyword.value.trim().toLowerCase();
    if (
      kw &&
      ![item.operator, item.target, item.summary].some((f) => f.toLowerCase().includes(kw))
    ) {
      return false;
    }
    if (actionFilter.value && item.action !== actionFilter.value) return false;
    return true;
  })
);

const columns = computed<TableColumnData[]>(() => [
  { title: t('networkAuditLog.columns.time'), dataIndex: 'time', width: 168, ellipsis: true, fixed: 'left' },
  { title: t('networkAuditLog.columns.operator'), dataIndex: 'operator', width: 120, ellipsis: true },
  { title: t('networkAuditLog.columns.action'), dataIndex: 'action', slotName: 'action', width: 120 },
  { title: t('networkAuditLog.columns.target'), dataIndex: 'target', width: 160, ellipsis: true },
  { title: t('networkAuditLog.columns.summary'), dataIndex: 'summary', width: 320, ellipsis: true },
  { title: t('networkAuditLog.columns.result'), dataIndex: 'result', slotName: 'result', width: 100 },
]);
</script>

<script lang="ts">
export default {
  name: 'NetworkAuditLog',
};
</script>
