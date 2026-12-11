<template>
  <div class="container">
    <!-- 骨架取自 /list/search-table：container → 单张 general-card → 页头 + 筛选 + 表格 -->
    <a-card class="general-card">
      <page-header
        :title="t('modelMonitor.title')"
        :subtitle="t('modelMonitor.desc')"
        :show-back="false"
      />

      <!-- 筛选条：搜索 + 时间粒度 + 时间范围，右侧「跟随最新」 -->
      <realtime-query
        :show-actions="false"
        search-key="queryId"
        :search-placeholder="t('modelMonitor.searchPlaceholder')"
        tab-key="window"
        :tab="activeWindow"
        :tab-options="windowOptions"
        :filters="filterFields"
        @search="handleSearch"
        @update:tab="handleWindowChange"
      />

      <a-space direction="vertical" fill :size="16">
        <!-- 运行指标：卡片网格模块借用 /dashboard/workplace -->
        <a-space direction="vertical" fill :size="12">
          <a-row align="center" justify="space-between">
            <a-typography-text bold>
              {{ t('modelMonitor.section.metrics') }}
            </a-typography-text>
            <a-space :size="16" align="center">
              <a-space :size="8" align="center">
                <a-switch v-model="followLatest" />
                <a-typography-text type="secondary">
                  {{ t('modelMonitor.followLatest') }}
                </a-typography-text>
              </a-space>
              <a-typography-text type="secondary">
                <icon-clock-circle />
                &#160;{{ t('modelMonitor.updatedAt', { time: updatedAt }) }}
              </a-typography-text>
            </a-space>
          </a-row>

          <a-grid :cols="24" :col-gap="12" :row-gap="12">
            <a-grid-item
              v-for="item in metrics"
              :key="item.key"
              :span="{ xs: 24, sm: 12, md: 8, lg: 6, xl: 6, xxl: 3 }"
            >
              <metric-card v-bind="item" />
            </a-grid-item>
          </a-grid>
        </a-space>

        <!-- 服务清单 -->
        <div>
          <table-toolbar
            v-model:size="size"
            :columns="columnSettingList"
            @refresh="refresh"
            @toggle-column="handleToggleColumn"
            @sort-column="handleColumnSort"
          >
            <template #title>
              <a-space :size="8" align="center">
                <icon-apps />
                {{ t('modelMonitor.service.title') }}
                <a-tag color="green" size="small">
                  {{
                    t('modelMonitor.service.running', { count: rows.length })
                  }}
                </a-tag>
              </a-space>
            </template>
          </table-toolbar>

          <a-table
            row-key="key"
            :loading="loading"
            :columns="columns"
            :data="rows"
            :bordered="false"
            :size="size"
            :pagination="pagination"
            :scroll="{ x: 1180 }"
            @sort-change="handleSortChange"
          >
            <template #name="{ record }">
              <a-space direction="vertical" :size="2">
                <a-typography-text bold>{{ record.name }}</a-typography-text>
                <a-typography-text type="secondary" ellipsis>
                  {{ record.runtime }}
                </a-typography-text>
              </a-space>
            </template>
            <template #status="{ record }">
              <a-badge
                :status="record.status === 'running' ? 'success' : 'danger'"
                :text="t(`modelMonitor.status.${record.status}`)"
              />
            </template>
            <template #health="{ record }">
              <a-badge
                :status="record.health === 'healthy' ? 'success' : 'warning'"
                :text="`${t(
                  `modelMonitor.health.${record.health}`
                )} · ${duration(record.latency)}`"
              />
            </template>
            <template #replicas="{ record }">
              {{ record.readyReplicas }}/{{ record.totalReplicas }}
            </template>
            <template #reqPerSec="{ record }">{{ record.reqPerSec }}</template>
            <template #ttft="{ record }">
              {{ duration(record.ttftP95) }}
            </template>
            <template #running="{ record }">
              {{ record.running }} / {{ record.waiting }}
            </template>
            <template #kvCache="{ record }">
              <a-progress :percent="record.kvCache" size="small" />
            </template>
          </a-table>
        </div>
      </a-space>
    </a-card>
  </div>
</template>

<script lang="ts" setup>
  import { computed, ref } from 'vue';
  import { useI18n } from 'vue-i18n';
  import type { TableColumnData } from '@arco-design/web-vue/es/table/interface';
  import PageHeader from '@/components/business/page-header.vue';
  import RealtimeQuery from '@/components/business/realtime-query.vue';
  import TableToolbar from '@/components/business/table-toolbar.vue';
  import type { QueryFilterField } from '@/components/business/types';
  import MetricCard from './components/metric-card.vue';
  import {
    METRICS,
    SERVICES,
    UPDATED_AT,
    WINDOW_OPTIONS,
    ServiceRow,
  } from './mock';

  type Column = TableColumnData & { checked?: boolean };
  type SizeProps = 'mini' | 'small' | 'medium' | 'large';

  const { t } = useI18n();

  const loading = ref(false);
  const size = ref<SizeProps>('medium');
  const followLatest = ref(true);
  // 时间粒度：与实时查询的切换组联动
  const activeWindow = ref('1h');
  // 搜索框当前值（请求 ID / Trace ID）
  const keyword = ref('');
  const timeRange = ref<(string | number | Date)[]>([]);
  const updatedAt = ref(UPDATED_AT);

  const windowOptions = computed(() =>
    WINDOW_OPTIONS.map((item) => ({ value: item.value, label: t(item.label) }))
  );

  const filterFields = computed<QueryFilterField[]>(() => [
    { key: 'timeRange', label: t('modelMonitor.timeRange'), type: 'range' },
  ]);

  const metrics = computed(() =>
    METRICS.map((item) => ({
      key: item.key,
      label: t(`modelMonitor.metric.${item.key}`),
      value: item.value,
      precision: item.precision,
      suffix: item.suffix,
      caption: item.caption ? t(`modelMonitor.caption.${item.key}`) : '',
      points: item.points,
    }))
  );

  const pad = (value: number) => String(value).padStart(2, '0');
  const timeText = () => {
    const date = new Date();
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(
      date.getDate()
    )} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(
      date.getSeconds()
    )}`;
  };

  // 毫秒以上自动换算成秒，与指标卡的展示口径一致
  const duration = (ms: number) =>
    ms >= 1000 ? `${Number((ms / 1000).toFixed(1))} s` : `${ms} ms`;

  const refresh = () => {
    loading.value = true;
    window.setTimeout(() => {
      updatedAt.value = timeText();
      loading.value = false;
    }, 300);
  };

  const handleSearch = (values: Record<string, any>) => {
    keyword.value = String(values.queryId ?? '');
    timeRange.value = values.timeRange ?? [];
    refresh();
  };

  const handleWindowChange = (value: string) => {
    activeWindow.value = value;
  };

  // 排序字段到数值的映射：表格只做前端排序
  const sortFieldMap: Record<string, (row: ServiceRow) => number> = {
    readyReplicas: (row) => row.readyReplicas,
    reqPerSec: (row) => row.reqPerSec,
    ttftP95: (row) => row.ttftP95,
    running: (row) => row.running,
    kvCache: (row) => row.kvCache,
  };

  const sortState = ref<{ field: string; direction: 'ascend' | 'descend' }>({
    field: '',
    direction: 'ascend',
  });

  const handleSortChange = (field: string, direction: 'ascend' | 'descend') => {
    sortState.value = { field: direction ? field : '', direction };
  };

  const rows = computed(() => {
    const kw = keyword.value.trim().toLowerCase();
    let list = SERVICES.filter(
      (item) =>
        !kw ||
        item.name.toLowerCase().includes(kw) ||
        item.runtime.toLowerCase().includes(kw)
    );
    const { field, direction } = sortState.value;
    const pick = sortFieldMap[field];
    if (pick) {
      const factor = direction === 'ascend' ? 1 : -1;
      list = [...list].sort((a, b) => (pick(a) - pick(b)) * factor);
    }
    return list;
  });

  // 列顺序固定为 dataIndex 序列，列设置拖拽只调整这个序列
  const columnOrder = ref<string[]>([
    'name',
    'status',
    'health',
    'readyReplicas',
    'reqPerSec',
    'ttftP95',
    'running',
    'kvCache',
  ]);

  const visibleColumns = ref<string[]>([...columnOrder.value]);

  const columnDefs = computed<Record<string, TableColumnData>>(() => ({
    name: {
      title: t('modelMonitor.table.service'),
      dataIndex: 'name',
      slotName: 'name',
      width: 280,
    },
    status: {
      title: t('modelMonitor.table.status'),
      dataIndex: 'status',
      slotName: 'status',
      width: 110,
      sortable: { sortDirections: ['ascend', 'descend'] },
    },
    health: {
      title: t('modelMonitor.table.health'),
      dataIndex: 'health',
      slotName: 'health',
      width: 190,
    },
    readyReplicas: {
      title: t('modelMonitor.table.replicas'),
      dataIndex: 'readyReplicas',
      slotName: 'replicas',
      width: 100,
      sortable: { sortDirections: ['ascend', 'descend'] },
    },
    reqPerSec: {
      title: t('modelMonitor.table.reqPerSec'),
      dataIndex: 'reqPerSec',
      slotName: 'reqPerSec',
      width: 110,
      sortable: { sortDirections: ['ascend', 'descend'] },
    },
    ttftP95: {
      title: t('modelMonitor.table.ttft'),
      dataIndex: 'ttftP95',
      slotName: 'ttft',
      width: 140,
      sortable: { sortDirections: ['ascend', 'descend'] },
    },
    running: {
      title: t('modelMonitor.table.running'),
      dataIndex: 'running',
      slotName: 'running',
      width: 190,
      sortable: { sortDirections: ['ascend', 'descend'] },
    },
    kvCache: {
      title: t('modelMonitor.table.kvCache'),
      dataIndex: 'kvCache',
      slotName: 'kvCache',
      width: 230,
      sortable: { sortDirections: ['ascend', 'descend'] },
    },
  }));

  const columns = computed<TableColumnData[]>(() =>
    columnOrder.value
      .map((key) => columnDefs.value[key])
      .filter((column) => visibleColumns.value.includes(column.dataIndex))
  );

  // 列设置面板：顺序与可见状态由页面持有
  const columnSettingList = computed<Column[]>(() =>
    columnOrder.value.map((key) => ({
      ...columnDefs.value[key],
      checked: visibleColumns.value.includes(key),
    }))
  );

  const handleToggleColumn = (payload: {
    column: Column;
    checked: boolean;
  }) => {
    const key = String(payload.column.dataIndex);
    visibleColumns.value = payload.checked
      ? [...visibleColumns.value, key]
      : visibleColumns.value.filter((item) => item !== key);
  };

  const handleColumnSort = (payload: {
    oldIndex: number;
    newIndex: number;
  }) => {
    const next = [...columnOrder.value];
    const [moved] = next.splice(payload.oldIndex, 1);
    next.splice(payload.newIndex, 0, moved);
    columnOrder.value = next;
  };

  const pagination = computed(() => ({
    total: rows.value.length,
    current: 1,
    pageSize: 20,
    showTotal: true,
    showPageSize: true,
    showJumper: false,
  }));
</script>

<script lang="ts">
  export default {
    name: 'ModelMonitorCenter',
  };
</script>
