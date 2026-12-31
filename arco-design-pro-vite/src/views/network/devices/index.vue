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
        :filters="filterFields"
        @search="handleSearch"
      >
        <template #actions>
          <a-button :loading="discovering" @click="handleDiscover">
            <template #icon><icon-scan /></template>
            {{ t('networkDevices.actions.discover') }}
          </a-button>
          <a-button @click="openImportModal">
            <template #icon><icon-import /></template>
            {{ t('networkDevices.actions.import') }}
          </a-button>
          <a-button type="primary" @click="openCreateModal">
            <template #icon><icon-plus /></template>
            {{ t('networkDevices.actions.add') }}
          </a-button>
        </template>
      </realtime-query>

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

    <a-modal
      v-model:visible="createVisible"
      :title="t('networkDevices.add.title')"
      :ok-loading="createLoading"
      :ok-text="t('networkDevices.add.confirm')"
      :cancel-text="t('networkDevices.add.cancel')"
      :width="560"
      @before-ok="handleCreateBeforeOk"
      @cancel="resetCreateForm"
    >
      <a-form
        ref="createFormRef"
        :model="createFormModel"
        :rules="createRules"
        auto-label-width
      >
        <a-form-item field="name" :label="t('networkDevices.columns.name')">
          <a-input
            v-model="createFormModel.name"
            :max-length="30"
            allow-clear
          />
        </a-form-item>
        <a-form-item field="role" :label="t('networkDevices.columns.role')">
          <a-select v-model="createFormModel.role" :options="roleOptions" />
        </a-form-item>
        <a-form-item field="ip" :label="t('networkDevices.detail.ip')">
          <a-input v-model="createFormModel.ip" :max-length="15" allow-clear />
        </a-form-item>
        <a-form-item field="model" :label="t('networkDevices.columns.model')">
          <a-input
            v-model="createFormModel.model"
            :max-length="30"
            allow-clear
          />
        </a-form-item>
        <a-form-item field="zone" :label="t('networkDevices.columns.zone')">
          <a-select v-model="createFormModel.zone" :options="zoneOptions" />
        </a-form-item>
        <a-form-item field="remark" :label="t('networkDevices.config.remark')">
          <a-textarea
            v-model="createFormModel.remark"
            :max-length="200"
            show-word-limit
            :auto-size="{ minRows: 2, maxRows: 4 }"
          />
        </a-form-item>
      </a-form>
    </a-modal>

    <a-modal
      v-model:visible="importVisible"
      :title="t('networkDevices.import.title')"
      :ok-loading="importLoading"
      :ok-text="t('networkDevices.import.confirm')"
      :cancel-text="t('networkDevices.import.cancel')"
      :width="640"
      @before-ok="handleImportBeforeOk"
      @cancel="importVisible = false"
    >
      <a-textarea
        v-model="importText"
        :rows="8"
        :placeholder="t('networkDevices.import.placeholder')"
      />
      <a-typography-text type="secondary" class="import-tip">
        {{ t('networkDevices.import.tip') }}
      </a-typography-text>
    </a-modal>
  </div>
</template>

<script lang="ts" setup>
  import { computed, ref } from 'vue';
  import { Message } from '@arco-design/web-vue';
  import { useI18n } from 'vue-i18n';
  import type { TableColumnData } from '@arco-design/web-vue/es/table/interface';
  import type { FieldRule } from '@arco-design/web-vue/es/form/interface';
  import PageHeader from '@/components/business/page-header.vue';
  import RealtimeQuery from '@/components/business/realtime-query.vue';
  import DetailModal from '@/components/business/detail-modal.vue';
  import ProgressCell from '@/components/business/progress-cell.vue';
  import type { QueryFilterField } from '@/components/business/types';
  import {
    DEVICE_LIST,
    DISCOVERY_POOL,
    ZONES,
    buildDevice,
    type DeviceDraft,
    type DeviceItem,
    type DeviceRole,
  } from './mock';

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

  const createVisible = ref(false);
  const createLoading = ref(false);
  const createFormRef = ref();
  const generateCreateForm = () => ({
    name: '',
    role: 'switch' as DeviceRole,
    ip: '',
    model: '',
    zone: 'access' as string,
    remark: '',
  });
  const createFormModel = ref(generateCreateForm());
  const createRules: Record<string, FieldRule[]> = {
    name: [{ required: true, message: t('networkDevices.add.nameRequired') }],
    role: [{ required: true, message: t('networkDevices.add.roleRequired') }],
    ip: [
      { required: true, message: t('networkDevices.add.ipRequired') },
      {
        match: /^(\d{1,3}\.){3}\d{1,3}$/,
        message: t('networkDevices.add.ipInvalid'),
      },
    ],
    zone: [{ required: true, message: t('networkDevices.add.zoneRequired') }],
  };

  const resetCreateForm = () => {
    createFormModel.value = generateCreateForm();
    createFormRef.value?.resetFields();
  };

  const openCreateModal = () => {
    resetCreateForm();
    createVisible.value = true;
  };

  const handleCreateBeforeOk = async (done: (closed: boolean) => void) => {
    try {
      await createFormRef.value?.validate();
    } catch {
      done(false);
      return;
    }
    createLoading.value = true;
    try {
      deviceList.value.unshift(
        buildDevice({
          name: createFormModel.value.name.trim(),
          role: createFormModel.value.role,
          ip: createFormModel.value.ip.trim(),
          zone: createFormModel.value.zone,
          model: createFormModel.value.model.trim() || undefined,
          remark: createFormModel.value.remark || undefined,
        })
      );
      Message.success(t('networkDevices.add.success'));
      done(true);
    } finally {
      createLoading.value = false;
    }
  };

  const importVisible = ref(false);
  const importLoading = ref(false);
  const importText = ref('');

  const openImportModal = () => {
    importText.value = '';
    importVisible.value = true;
  };

  const normalizeImportItem = (raw: unknown): DeviceDraft | null => {
    if (typeof raw !== 'object' || raw === null) return null;
    const { name, role, ip, zone, model, remark } = raw as Record<
      string,
      unknown
    >;
    const trimmedName = typeof name === 'string' ? name.trim() : '';
    const trimmedIp = typeof ip === 'string' ? ip.trim() : '';
    if (!trimmedName || !trimmedIp) return null;
    if (
      !(['controller', 'switch', 'router'] as const).includes(
        role as DeviceRole
      )
    )
      return null;
    if (!ZONES.includes(zone as (typeof ZONES)[number])) return null;
    return {
      name: trimmedName,
      role: role as DeviceRole,
      ip: trimmedIp,
      zone: zone as string,
      model: typeof model === 'string' ? model : undefined,
      remark: typeof remark === 'string' ? remark : undefined,
    };
  };

  const handleImportBeforeOk = async (done: (closed: boolean) => void) => {
    let parsed: unknown;
    try {
      parsed = JSON.parse(importText.value);
    } catch {
      Message.error(t('networkDevices.import.parseError'));
      done(false);
      return;
    }
    if (!Array.isArray(parsed)) {
      Message.error(t('networkDevices.import.parseError'));
      done(false);
      return;
    }
    const existing = new Set(deviceList.value.map((d) => d.name));
    const { valid, skipped } = parsed.reduce<{
      valid: DeviceDraft[];
      skipped: number;
    }>(
      (acc, raw) => {
        const draft = normalizeImportItem(raw);
        if (!draft || existing.has(draft.name)) {
          acc.skipped += 1;
          return acc;
        }
        existing.add(draft.name);
        acc.valid.push(draft);
        return acc;
      },
      { valid: [], skipped: 0 }
    );
    if (!valid.length) {
      Message.error(t('networkDevices.import.empty'));
      done(false);
      return;
    }
    importLoading.value = true;
    setTimeout(() => {
      deviceList.value.unshift(...valid.map(buildDevice));
      if (skipped) {
        Message.warning(
          t('networkDevices.import.partial', { n: valid.length, m: skipped })
        );
      } else {
        Message.success(
          t('networkDevices.import.success', { n: valid.length })
        );
      }
      importLoading.value = false;
      done(true);
    }, 300);
  };

  const discovering = ref(false);
  const handleDiscover = () => {
    discovering.value = true;
    setTimeout(() => {
      const existing = new Set(deviceList.value.map((d) => d.name));
      const fresh = DISCOVERY_POOL.filter((c) => !existing.has(c.name));
      if (fresh.length) {
        deviceList.value.unshift(...fresh.map(buildDevice));
        Message.success(
          t('networkDevices.discover.success', { n: fresh.length })
        );
      } else {
        Message.info(t('networkDevices.discover.none'));
      }
      discovering.value = false;
    }, 1200);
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

  .import-tip {
    display: block;
    margin-top: 8px;
  }
</style>
