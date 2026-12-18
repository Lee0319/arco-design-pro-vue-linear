<template>
  <div class="container container-fill">
    <a-card class="general-card">
      <page-header
        v-model:tab="activeTab"
        :title="$t('menu.model.inference')"
        :show-back="false"
        :tab-options="tabOptions"
      />
      <div class="inference-body">
        <template v-if="activeTab === 'preset'">
          <realtime-query
            search-key="keyword"
            :search-placeholder="$t('modelInference.searchPlaceholder')"
            :filters="[]"
            :show-tabs="false"
            :show-actions="false"
            @search="handlePresetSearch"
          />
          <a-table
            row-key="id"
            :data="presetList"
            :columns="presetColumns"
            :pagination="false"
            :bordered="false"
            size="medium"
            :scroll="{ x: 982 }"
          >
            <template #service="{ record }">
              <a-space direction="vertical" :size="0" class="cell-stack">
                <a-typography-text class="cell-link">
                  {{ record.service }}
                </a-typography-text>
                <span class="cell-sub">
                  {{ $t('modelInference.fromPlaza') }}
                </span>
              </a-space>
            </template>
            <template #modelId="{ record }">
              <a-space direction="vertical" :size="0" class="cell-stack">
                <span class="cell-main">{{ record.modelId }}</span>
                <span class="cell-sub">{{ record.endpoint }}</span>
              </a-space>
            </template>
            <template #operations>
              <a-space class="cell-ops" :size="0">
                <a-button type="text" size="medium">
                  {{ $t('modelInference.actions.apiAccess') }}
                </a-button>
                <a-button type="text" size="medium">
                  {{ $t('modelInference.actions.try') }}
                </a-button>
                <a-button type="text" size="medium">
                  {{ $t('modelInference.actions.detail') }}
                </a-button>
              </a-space>
            </template>
          </a-table>
        </template>

        <template v-else>
          <realtime-query
            search-key="keyword"
            :search-placeholder="$t('modelInference.searchPlaceholder')"
            :filters="[]"
            :show-tabs="false"
            :show-actions="false"
            @search="handleCustomSearch"
          >
            <template #actions>
              <a-button type="primary" @click="openCreateModal">
                {{ $t('modelInference.create') }}
              </a-button>
            </template>
          </realtime-query>
          <a-table
            row-key="id"
            :data="customList"
            :columns="customColumns"
            :pagination="false"
            :bordered="false"
            size="medium"
            :scroll="{ x: 1123 }"
          >
            <template #endpointName="{ record }">
              <a-space direction="vertical" :size="0" class="cell-stack">
                <a-typography-text class="cell-link">
                  {{ record.endpointName }}
                </a-typography-text>
                <span class="cell-sub">{{ record.endpoint }}</span>
              </a-space>
            </template>
            <template #service="{ record }">
              <a-space direction="vertical" :size="0" class="cell-stack">
                <span class="cell-main">{{ record.service }}</span>
                <span class="cell-sub">
                  {{ $t('modelInference.fromPlaza') }}
                </span>
              </a-space>
            </template>
            <template #status="{ record }">
              <a-badge
                v-if="record.status === 'normal'"
                status="success"
                :text="$t('modelInference.status.normal')"
              />
            </template>
            <template #operations>
              <a-space class="cell-ops" :size="0">
                <a-button type="text" size="medium">
                  {{ $t('modelInference.actions.apiAccess') }}
                </a-button>
                <a-button type="text" size="medium">
                  {{ $t('modelInference.actions.try') }}
                </a-button>
                <a-button type="text" size="medium">
                  {{ $t('modelInference.actions.edit') }}
                </a-button>
                <a-dropdown position="br">
                  <a-button type="text" size="medium">
                    {{ $t('modelInference.actions.more') }}
                    <icon-down />
                  </a-button>
                  <template #content>
                    <a-doption>
                      {{ $t('modelInference.actions.detail') }}
                    </a-doption>
                  </template>
                </a-dropdown>
              </a-space>
            </template>
          </a-table>
        </template>
      </div>
    </a-card>

    <a-modal
      v-model:visible="createVisible"
      :title="$t('modelInference.create.title')"
      :ok-text="$t('modelInference.create.confirm')"
      :cancel-text="$t('modelInference.create.cancel')"
      :width="640"
      title-align="start"
      unmount-on-close
      @before-ok="handleCreateBeforeOk"
      @cancel="resetCreateForm"
    >
      <a-form
        ref="createFormRef"
        :model="createFormModel"
        :rules="createRules"
        auto-label-width
      >
        <a-form-item
          field="endpointName"
          :label="$t('modelInference.create.name')"
        >
          <a-input
            v-model="createFormModel.endpointName"
            :placeholder="$t('modelInference.create.placeholder')"
            :max-length="64"
          />
        </a-form-item>
        <a-form-item
          field="endpointSuffix"
          :label="$t('modelInference.create.endpointId')"
        >
          <a-input
            v-model="createFormModel.endpointSuffix"
            :prepend="ENDPOINT_ID_PREFIX"
            :placeholder="$t('modelInference.create.endpointSuffix')"
            :max-length="32"
          />
        </a-form-item>
        <a-form-item
          field="service"
          :label="$t('modelInference.create.service')"
        >
          <a-select
            v-model="createFormModel.service"
            :placeholder="$t('modelInference.create.servicePlaceholder')"
            :options="serviceOptions"
            allow-search
          />
        </a-form-item>
        <a-form-item
          field="description"
          :label="$t('modelInference.create.description')"
        >
          <a-textarea
            v-model="createFormModel.description"
            :placeholder="$t('modelInference.create.placeholder')"
            :max-length="200"
            show-word-limit
            :auto-size="{ minRows: 4, maxRows: 6 }"
          />
        </a-form-item>
      </a-form>
    </a-modal>
  </div>
</template>

<script lang="ts" setup>
  import { computed, ref } from 'vue';
  import { useI18n } from 'vue-i18n';
  import { TableColumnData } from '@arco-design/web-vue';
  import type { FieldRule } from '@arco-design/web-vue';
  import type { QueryTabOption } from '@/components/business/types';
  import PageHeader from '@/components/business/page-header.vue';
  import RealtimeQuery from '@/components/business/realtime-query.vue';
  import type { CustomServiceItem } from './mock';
  import { CUSTOM_SERVICE_LIST, PRESET_SERVICE_LIST } from './mock';

  const { t } = useI18n();

  const ENDPOINT_ID_PREFIX = 'ep_lnx80urlk_';

  const activeTab = ref('custom');
  const tabOptions = computed<QueryTabOption[]>(() => [
    { label: t('modelInference.tab.custom'), value: 'custom' },
    { label: t('modelInference.tab.preset'), value: 'preset' },
  ]);
  const presetKeyword = ref('');
  const customKeyword = ref('');

  const handlePresetSearch = (values: Record<string, any>) => {
    presetKeyword.value = String(values.keyword ?? '');
  };

  const handleCustomSearch = (values: Record<string, any>) => {
    customKeyword.value = String(values.keyword ?? '');
  };

  const createdList = ref<CustomServiceItem[]>([]);

  const createVisible = ref(false);
  const createFormRef = ref();
  const generateCreateFormModel = () => ({
    endpointName: '',
    endpointSuffix: '',
    service: '',
    description: '',
  });
  const createFormModel = ref(generateCreateFormModel());
  const createRules: Record<string, FieldRule[]> = {
    endpointName: [
      { required: true, message: t('modelInference.create.required.name') },
    ],
    endpointSuffix: [
      { required: true, message: t('modelInference.create.required.endpoint') },
    ],
    service: [
      { required: true, message: t('modelInference.create.required.service') },
    ],
  };

  const serviceOptions = computed(() => {
    const names = new Set(
      [...PRESET_SERVICE_LIST, ...CUSTOM_SERVICE_LIST].map(
        (item) => item.service
      )
    );
    return Array.from(names).map((name) => ({ label: name, value: name }));
  });

  const formatDateTime = (date: Date) => {
    const pad = (n: number) => `${n}`.padStart(2, '0');
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(
      date.getDate()
    )} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(
      date.getSeconds()
    )}`;
  };

  const resetCreateForm = () => {
    createFormModel.value = generateCreateFormModel();
    createFormRef.value?.resetFields();
  };

  const openCreateModal = () => {
    resetCreateForm();
    createVisible.value = true;
  };

  const handleCreateBeforeOk = async (done: (closed: boolean) => void) => {
    const form = createFormRef.value;
    if (!form) {
      done(false);
      return;
    }
    try {
      await form.validate();
    } catch (err) {
      done(false);
      return;
    }
    createdList.value.unshift({
      id: `custom-${Date.now()}`,
      endpointName: createFormModel.value.endpointName,
      endpoint: `${ENDPOINT_ID_PREFIX}${createFormModel.value.endpointSuffix}`,
      service: createFormModel.value.service,
      status: 'normal',
      billing: '按Token收费',
      project: 'default',
      createdAt: formatDateTime(new Date()),
      creator: 'admin',
    });
    done(true);
  };

  const presetList = computed(() =>
    PRESET_SERVICE_LIST.filter((item) => {
      const keyword = presetKeyword.value.trim().toLowerCase();
      if (!keyword) return true;
      return (
        item.service.toLowerCase().includes(keyword) ||
        item.modelId.toLowerCase().includes(keyword)
      );
    })
  );

  const customList = computed(() =>
    [...createdList.value, ...CUSTOM_SERVICE_LIST].filter((item) => {
      const keyword = customKeyword.value.trim().toLowerCase();
      if (!keyword) return true;
      return (
        item.endpointName.toLowerCase().includes(keyword) ||
        item.endpoint.toLowerCase().includes(keyword) ||
        item.service.toLowerCase().includes(keyword)
      );
    })
  );

  const presetColumns = computed<TableColumnData[]>(() => [
    {
      title: t('modelInference.columns.service'),
      dataIndex: 'service',
      width: 170,
      slotName: 'service',
      fixed: 'left',
    },
    {
      title: t('modelInference.columns.modelId'),
      dataIndex: 'modelId',
      width: 228,
      slotName: 'modelId',
      ellipsis: true,
    },
    {
      title: t('modelInference.columns.billing'),
      dataIndex: 'billing',
      width: 106,
      ellipsis: true,
    },
    {
      title: t('modelInference.columns.project'),
      dataIndex: 'project',
      width: 96,
      ellipsis: true,
    },
    {
      title: t('modelInference.columns.createdAt'),
      dataIndex: 'createdAt',
      width: 168,
      ellipsis: true,
    },
    {
      title: t('modelInference.columns.operations'),
      slotName: 'operations',
      width: 214,
      fixed: 'right',
    },
  ]);

  const customColumns = computed<TableColumnData[]>(() => [
    {
      title: t('modelInference.columns.endpoint'),
      dataIndex: 'endpointName',
      width: 206,
      slotName: 'endpointName',
      fixed: 'left',
    },
    {
      title: t('modelInference.columns.service'),
      dataIndex: 'service',
      width: 176,
      slotName: 'service',
      ellipsis: true,
    },
    {
      title: t('modelInference.columns.status'),
      dataIndex: 'status',
      width: 76,
      slotName: 'status',
      ellipsis: true,
    },
    {
      title: t('modelInference.columns.billing'),
      dataIndex: 'billing',
      width: 105,
      ellipsis: true,
    },
    {
      title: t('modelInference.columns.project'),
      dataIndex: 'project',
      width: 96,
      ellipsis: true,
    },
    {
      title: t('modelInference.columns.createdAt'),
      dataIndex: 'createdAt',
      width: 168,
      ellipsis: true,
    },
    {
      title: t('modelInference.columns.creator'),
      dataIndex: 'creator',
      width: 80,
      ellipsis: true,
    },
    {
      title: t('modelInference.columns.operations'),
      slotName: 'operations',
      width: 216,
      fixed: 'right',
    },
  ]);
</script>

<script lang="ts">
  export default {
    name: 'ModelInference',
  };
</script>

<style scoped lang="less">
  .container {
    .cell-main {
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .cell-link {
      color: rgb(var(--primary-6));
      line-height: 20px;
      cursor: pointer;
    }

    .cell-stack {
      width: 100%;
      line-height: 20px;
    }

    .cell-link {
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .cell-sub {
      color: var(--color-text-3);
      font-size: 12px;
      line-height: 16px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
  }
</style>
