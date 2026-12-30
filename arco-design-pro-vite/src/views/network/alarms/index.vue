<template>
  <div class="container container-fill">
    <a-card class="general-card">
      <page-header
        :title="t('networkAlarms.title')"
        :subtitle="t('networkAlarms.desc')"
        :show-back="false"
      />

      <realtime-query
        search-key="keyword"
        :search-placeholder="t('networkAlarms.searchPlaceholder')"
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
        <template #level="{ record }">
          <a-tag :color="levelColor(record.level)" size="small">
            {{ t(`networkAlarms.level.${record.level}`) }}
          </a-tag>
        </template>
        <template #title="{ record }">
          <a-typography-text ellipsis>{{ record.title }}</a-typography-text>
        </template>
        <template #status="{ record }">
          <a-badge
            :status="statusBadge(record.status)"
            :text="t(`networkAlarms.status.${record.status}`)"
          />
        </template>
        <template #operations="{ record }">
          <a-space class="cell-ops" :size="0">
            <a-button
              type="text"
              size="medium"
              :disabled="record.status !== 'active'"
              @click="handleAck(record)"
            >
              {{ t('networkAlarms.actions.ack') }}
            </a-button>
            <a-button type="text" size="medium" @click="openDetail(record)">
              {{ t('networkAlarms.actions.detail') }}
            </a-button>
          </a-space>
        </template>
      </a-table>
    </a-card>

    <detail-modal
      v-model:visible="detailVisible"
      :title="t('networkAlarms.detail.title')"
    >
      <a-space direction="vertical" fill :size="16">
        <a-space :size="8" wrap>
          <a-tag v-if="detailAlarm" :color="levelColor(detailAlarm.level)" size="small">
            {{ t(`networkAlarms.level.${detailAlarm.level}`) }}
          </a-tag>
          <a-typography-text bold>{{ detailAlarm?.title }}</a-typography-text>
        </a-space>
        <a-descriptions
          :data="detailFields"
          layout="inline-horizontal"
          :column="{ xs: 1, sm: 2 }"
        />
      </a-space>
    </detail-modal>
  </div>
</template>

<script lang="ts" setup>
import { computed, ref } from 'vue';
import { Message } from '@arco-design/web-vue';
import { useI18n } from 'vue-i18n';
import type { TableColumnData } from '@arco-design/web-vue/es/table/interface';
import PageHeader from '@/components/business/page-header.vue';
import RealtimeQuery from '@/components/business/realtime-query.vue';
import DetailModal from '@/components/business/detail-modal.vue';
import type { QueryFilterField } from '@/components/business/types';
import { ALARM_LIST, type AlarmItem } from './mock';

const { t } = useI18n();

const keyword = ref('');
const levelFilter = ref('');
const statusFilter = ref('');

const alarmList = ref<AlarmItem[]>(ALARM_LIST.map((item) => ({ ...item })));

const levelOptions = computed(() =>
  (['critical', 'major', 'minor'] as const).map((value) => ({
    label: t(`networkAlarms.level.${value}`),
    value,
  }))
);

const statusOptions = computed(() =>
  (['active', 'acknowledged', 'resolved'] as const).map((value) => ({
    label: t(`networkAlarms.status.${value}`),
    value,
  }))
);

const filterFields = computed<QueryFilterField[]>(() => [
  { key: 'level', label: t('networkAlarms.filter.level'), type: 'select', options: levelOptions.value },
  { key: 'status', label: t('networkAlarms.filter.status'), type: 'select', options: statusOptions.value },
]);

const levelMap: Record<AlarmItem['level'], { color: string }> = {
  critical: { color: 'red' },
  major: { color: 'orange' },
  minor: { color: 'blue' },
};

const statusMap: Record<AlarmItem['status'], { badge: 'processing' | 'warning' | 'success' }> = {
  active: { badge: 'processing' },
  acknowledged: { badge: 'warning' },
  resolved: { badge: 'success' },
};

const levelColor = (level: AlarmItem['level']) => levelMap[level].color;
const statusBadge = (status: AlarmItem['status']) => statusMap[status].badge;

const handleSearch = (values: Record<string, any>) => {
  keyword.value = String(values.keyword ?? '');
  levelFilter.value = String(values.level ?? '');
  statusFilter.value = String(values.status ?? '');
};

const rows = computed(() =>
  alarmList.value.filter((item) => {
    const kw = keyword.value.trim().toLowerCase();
    if (kw && ![item.title, item.device].some((f) => f.toLowerCase().includes(kw))) {
      return false;
    }
    if (levelFilter.value && item.level !== levelFilter.value) return false;
    if (statusFilter.value && item.status !== statusFilter.value) return false;
    return true;
  })
);

const detailVisible = ref(false);
const detailAlarm = ref<AlarmItem>();
const detailFields = computed(() => {
  const a = detailAlarm.value;
  if (!a) return [];
  return [
    { label: t('networkAlarms.columns.device'), value: a.device },
    { label: t('networkAlarms.columns.source'), value: a.source },
    { label: t('networkAlarms.columns.time'), value: a.time },
    { label: t('networkAlarms.columns.status'), value: t(`networkAlarms.status.${a.status}`) },
    { label: t('networkAlarms.columns.assignee'), value: a.assignee },
  ];
});

const openDetail = (record: AlarmItem) => {
  detailAlarm.value = record;
  detailVisible.value = true;
};

const handleAck = (record: AlarmItem) => {
  const target = alarmList.value.find((item) => item.id === record.id);
  if (target) {
    target.status = 'acknowledged';
    target.assignee = 'admin';
  }
  Message.success(t('networkAlarms.ack.success'));
};

const columns = computed<TableColumnData[]>(() => [
  { title: t('networkAlarms.columns.level'), dataIndex: 'level', slotName: 'level', width: 110 },
  { title: t('networkAlarms.columns.title'), dataIndex: 'title', slotName: 'title', width: 340 },
  { title: t('networkAlarms.columns.device'), dataIndex: 'device', width: 160, ellipsis: true },
  { title: t('networkAlarms.columns.source'), dataIndex: 'source', width: 120, ellipsis: true },
  { title: t('networkAlarms.columns.time'), dataIndex: 'time', width: 168, ellipsis: true },
  { title: t('networkAlarms.columns.status'), dataIndex: 'status', slotName: 'status', width: 120 },
  { title: t('networkAlarms.columns.assignee'), dataIndex: 'assignee', width: 100, ellipsis: true },
  { title: t('networkAlarms.columns.operations'), slotName: 'operations', width: 170, fixed: 'right' },
]);
</script>

<script lang="ts">
export default {
  name: 'NetworkAlarms',
};
</script>
