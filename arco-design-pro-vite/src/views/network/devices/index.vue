<template>
  <div class="container container-fill">
    <a-card class="general-card">
      <page-header
        :title="t('networkDevices.title')"
        :subtitle="t('networkDevices.desc')"
        :show-back="false"
      />

      <realtime-query
        search-key="keyword"
        :search-placeholder="t('networkDevices.searchPlaceholder')"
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
        <template #name="{ record }">
          <a-space class="device-name" direction="vertical" :size="2" fill>
            <a-typography-text bold>{{ record.name }}</a-typography-text>
            <a-typography-text class="device-sub" type="secondary" ellipsis>
              {{ record.ip }}
            </a-typography-text>
          </a-space>
        </template>
        <template #role="{ record }">
          {{ t(`networkDevices.role.${record.role}`) }}
        </template>
        <template #status="{ record }">
          <a-badge
            :status="statusBadge(record.status)"
            :text="t(`networkDevices.status.${record.status}`)"
          />
        </template>
        <template #utilization="{ record }">
          <progress-cell :percent="record.utilization" />
        </template>
        <template #zone="{ record }">
          {{ t(`networkDevices.zone.${record.zone}`) }}
        </template>
        <template #operations="{ record }">
          <a-space class="cell-ops" :size="0">
            <a-button type="text" size="medium" @click="openDetail(record)">
              {{ t('networkDevices.actions.detail') }}
            </a-button>
            <a-button
              type="text"
              size="medium"
              :disabled="record.status === 'offline'"
              @click="openConfig(record)"
            >
              {{ t('networkDevices.actions.config') }}
            </a-button>
          </a-space>
        </template>
      </a-table>
    </a-card>

    <detail-modal
      v-model:visible="detailVisible"
      :title="t('networkDevices.detail.title')"
    >
      <a-descriptions
        :data="detailFields"
        layout="inline-horizontal"
        :column="{ xs: 1, sm: 2 }"
      />
    </detail-modal>

    <a-modal
      v-model:visible="configVisible"
      :title="t('networkDevices.config.title')"
      :width="560"
      title-align="start"
      unmount-on-close
      @cancel="configVisible = false"
    >
      <a-form :model="configForm" auto-label-width>
        <a-form-item :label="t('networkDevices.columns.name')">
          <a-input :model-value="configDevice?.name" disabled />
        </a-form-item>
        <a-form-item :label="t('networkDevices.config.zone')">
          <a-select v-model="configForm.zone" :options="zoneOptions" />
        </a-form-item>
        <a-form-item :label="t('networkDevices.config.remark')">
          <a-textarea
            v-model="configForm.remark"
            :max-length="200"
            show-word-limit
            :auto-size="{ minRows: 3, maxRows: 5 }"
          />
        </a-form-item>
      </a-form>
      <template #footer>
        <a-space>
          <a-button @click="configVisible = false">
            {{ t('networkDevices.config.cancel') }}
          </a-button>
          <a-button type="primary" @click="handleConfigSave">
            {{ t('networkDevices.config.confirm') }}
          </a-button>
        </a-space>
      </template>
    </a-modal>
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
  import ProgressCell from '@/components/business/progress-cell.vue';
  import type { QueryFilterField } from '@/components/business/types';
  import { DEVICE_LIST, type DeviceItem } from './mock';

  const { t } = useI18n();

  const keyword = ref('');
  const roleFilter = ref('');
  const statusFilter = ref('');

  const deviceList = ref<DeviceItem[]>(
    DEVICE_LIST.map((item) => ({ ...item }))
  );

  const roleOptions = computed(() =>
    (['controller', 'switch', 'router'] as const).map((value) => ({
      label: t(`networkDevices.role.${value}`),
      value,
    }))
  );

  const statusOptions = computed(() =>
    (['online', 'standby', 'offline'] as const).map((value) => ({
      label: t(`networkDevices.status.${value}`),
      value,
    }))
  );

  const zoneOptions = computed(() =>
    (['core', 'aggregation', 'access', 'edge'] as const).map((value) => ({
      label: t(`networkDevices.zone.${value}`),
      value,
    }))
  );

  const filterFields = computed<QueryFilterField[]>(() => [
    {
      key: 'role',
      label: t('networkDevices.filter.role'),
      type: 'select',
      options: roleOptions.value,
    },
    {
      key: 'status',
      label: t('networkDevices.filter.status'),
      type: 'select',
      options: statusOptions.value,
    },
  ]);

  const statusMap: Record<
    DeviceItem['status'],
    { badge: 'success' | 'warning' | 'normal' }
  > = {
    online: { badge: 'success' },
    standby: { badge: 'warning' },
    offline: { badge: 'normal' },
  };

  const statusBadge = (status: DeviceItem['status']) => statusMap[status].badge;

  const handleSearch = (values: Record<string, any>) => {
    keyword.value = String(values.keyword ?? '');
    roleFilter.value = String(values.role ?? '');
    statusFilter.value = String(values.status ?? '');
  };

  const rows = computed(() =>
    deviceList.value.filter((item) => {
      const kw = keyword.value.trim().toLowerCase();
      if (
        kw &&
        ![item.name, item.ip, item.model].some((f) =>
          f.toLowerCase().includes(kw)
        )
      ) {
        return false;
      }
      if (roleFilter.value && item.role !== roleFilter.value) return false;
      if (statusFilter.value && item.status !== statusFilter.value)
        return false;
      return true;
    })
  );

  const detailVisible = ref(false);
  const detailDevice = ref<DeviceItem>();
  const detailFields = computed(() => {
    const d = detailDevice.value;
    if (!d) return [];
    return [
      { label: t('networkDevices.columns.name'), value: d.name },
      { label: t('networkDevices.detail.ip'), value: d.ip },
      {
        label: t('networkDevices.columns.role'),
        value: t(`networkDevices.role.${d.role}`),
      },
      {
        label: t('networkDevices.columns.status'),
        value: t(`networkDevices.status.${d.status}`),
      },
      { label: t('networkDevices.columns.model'), value: d.model },
      { label: t('networkDevices.columns.version'), value: d.version },
      { label: t('networkDevices.columns.ports'), value: String(d.ports) },
      {
        label: t('networkDevices.columns.utilization'),
        value: `${d.utilization}%`,
      },
      {
        label: t('networkDevices.columns.zone'),
        value: t(`networkDevices.zone.${d.zone}`),
      },
      { label: t('networkDevices.columns.heartbeat'), value: d.heartbeat },
    ];
  });

  const openDetail = (record: DeviceItem) => {
    detailDevice.value = record;
    detailVisible.value = true;
  };

  const configVisible = ref(false);
  const configDevice = ref<DeviceItem>();
  const configForm = ref({ zone: '', remark: '' });

  const openConfig = (record: DeviceItem) => {
    configDevice.value = record;
    configForm.value = { zone: record.zone, remark: record.remark ?? '' };
    configVisible.value = true;
  };

  const handleConfigSave = () => {
    const target = deviceList.value.find(
      (item) => item.id === configDevice.value?.id
    );
    if (target) {
      target.zone = configForm.value.zone as DeviceItem['zone'];
      target.remark = configForm.value.remark;
    }
    configVisible.value = false;
    Message.success(t('networkDevices.config.success'));
  };

  const columns = computed<TableColumnData[]>(() => [
    {
      title: t('networkDevices.columns.name'),
      dataIndex: 'name',
      slotName: 'name',
      width: 260,
      fixed: 'left',
    },
    {
      title: t('networkDevices.columns.role'),
      dataIndex: 'role',
      slotName: 'role',
      width: 100,
    },
    {
      title: t('networkDevices.columns.status'),
      dataIndex: 'status',
      slotName: 'status',
      width: 100,
    },
    {
      title: t('networkDevices.columns.model'),
      dataIndex: 'model',
      width: 180,
      ellipsis: true,
    },
    {
      title: t('networkDevices.columns.version'),
      dataIndex: 'version',
      width: 100,
      ellipsis: true,
    },
    {
      title: t('networkDevices.columns.ports'),
      dataIndex: 'ports',
      width: 90,
      align: 'right',
    },
    {
      title: t('networkDevices.columns.utilization'),
      dataIndex: 'utilization',
      slotName: 'utilization',
      width: 150,
    },
    {
      title: t('networkDevices.columns.zone'),
      dataIndex: 'zone',
      slotName: 'zone',
      width: 120,
      ellipsis: true,
    },
    {
      title: t('networkDevices.columns.heartbeat'),
      dataIndex: 'heartbeat',
      width: 168,
      ellipsis: true,
    },
    {
      title: t('networkDevices.columns.operations'),
      slotName: 'operations',
      width: 170,
      fixed: 'right',
    },
  ]);
</script>

<script lang="ts">
  export default {
    name: 'NetworkDevices',
  };
</script>

<style scoped lang="less">
  .device-name.arco-space-vertical {
    row-gap: 2px !important;
  }

  .device-sub {
    font-size: 12px;
    margin: 0;
  }
</style>
