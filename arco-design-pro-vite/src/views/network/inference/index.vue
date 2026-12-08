<template>
  <div class="container">
    <a-card class="general-card">
      <page-header
        v-model:tab="activeTab"
        :title="$t('menu.network.inference')"
        :show-back="false"
        :tab-options="tabOptions"
      />
      <div class="inference-body">
        <template v-if="activeTab === 'preset'">
          <realtime-query
            search-key="keyword"
            :search-placeholder="$t('networkInference.searchPlaceholder')"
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
          >
            <template #service="{ record }">
              <a-space direction="vertical" :size="0" class="cell-stack">
                <a-typography-text class="cell-link">
                  {{ record.service }}
                </a-typography-text>
                <span class="cell-sub">
                  {{ $t('networkInference.fromPlaza') }}
                </span>
              </a-space>
            </template>
            <template #modelId="{ record }">
              <a-space direction="vertical" :size="0" class="cell-stack">
                <span>{{ record.modelId }}</span>
                <span class="cell-sub">{{ record.endpoint }}</span>
              </a-space>
            </template>
            <template #operations>
              <a-space class="cell-ops" :size="0">
                <a-button type="text" size="medium">
                  {{ $t('networkInference.actions.apiAccess') }}
                </a-button>
                <a-button type="text" size="medium">
                  {{ $t('networkInference.actions.try') }}
                </a-button>
                <a-button type="text" size="medium">
                  {{ $t('networkInference.actions.detail') }}
                </a-button>
              </a-space>
            </template>
          </a-table>
        </template>

        <template v-else>
          <realtime-query
            search-key="keyword"
            :search-placeholder="$t('networkInference.searchPlaceholder')"
            :filters="[]"
            :show-tabs="false"
            :show-actions="false"
            @search="handleCustomSearch"
          >
            <template #actions>
              <a-button type="primary" @click="openCreateModal">
                {{ $t('networkInference.create') }}
              </a-button>
            </template>
          </realtime-query>
          <a-table
            row-key="id"
            :data="customList"
            :columns="customColumns"
            :pagination="false"
            :bordered="false"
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
                <span>{{ record.service }}</span>
                <span class="cell-sub">
                  {{ $t('networkInference.fromPlaza') }}
                </span>
              </a-space>
            </template>
            <template #status="{ record }">
              <a-badge
                v-if="record.status === 'normal'"
                status="success"
                :text="$t('networkInference.status.normal')"
              />
            </template>
            <template #operations>
              <a-space class="cell-ops" :size="0">
                <a-button type="text" size="medium">
                  {{ $t('networkInference.actions.apiAccess') }}
                </a-button>
                <a-button type="text" size="medium">
                  {{ $t('networkInference.actions.try') }}
                </a-button>
                <a-button type="text" size="medium">
                  {{ $t('networkInference.actions.edit') }}
                </a-button>
                <a-dropdown position="br">
                  <a-button type="text" size="medium">
                    {{ $t('networkInference.actions.more') }}
                    <icon-down />
                  </a-button>
                  <template #content>
                    <a-doption>
                      {{ $t('networkInference.actions.detail') }}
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
      :title="$t('networkInference.create.title')"
      :ok-text="$t('networkInference.create.confirm')"
      :cancel-text="$t('networkInference.create.cancel')"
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
          :label="$t('networkInference.create.name')"
        >
          <a-input
            v-model="createFormModel.endpointName"
            :placeholder="$t('networkInference.create.placeholder')"
            :max-length="64"
          />
        </a-form-item>
        <a-form-item
          field="endpointSuffix"
          :label="$t('networkInference.create.endpointId')"
        >
          <a-input
            v-model="createFormModel.endpointSuffix"
            :prepend="ENDPOINT_ID_PREFIX"
            :placeholder="$t('networkInference.create.endpointSuffix')"
            :max-length="32"
          />
        </a-form-item>
        <a-form-item
          field="service"
          :label="$t('networkInference.create.service')"
        >
          <a-select
            v-model="createFormModel.service"
            :placeholder="$t('networkInference.create.servicePlaceholder')"
            :options="serviceOptions"
            allow-search
          />
        </a-form-item>
        <a-form-item
          field="description"
          :label="$t('networkInference.create.description')"
        >
          <a-textarea
            v-model="createFormModel.description"
            :placeholder="$t('networkInference.create.placeholder')"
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
    { label: t('networkInference.tab.custom'), value: 'custom' },
    { label: t('networkInference.tab.preset'), value: 'preset' },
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
      { required: true, message: t('networkInference.create.required.name') },
    ],
    endpointSuffix: [
      { required: true, message: t('networkInference.create.required.endpoint') },
    ],
    service: [
      { required: true, message: t('networkInference.create.required.service') },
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
      title: t('networkInference.columns.service'),
      dataIndex: 'service',
      slotName: 'service',
    },
    {
      title: t('networkInference.columns.modelId'),
      dataIndex: 'modelId',
      slotName: 'modelId',
    },
    {
      title: t('networkInference.columns.billing'),
      dataIndex: 'billing',
    },
    {
      title: t('networkInference.columns.project'),
      dataIndex: 'project',
    },
    {
      title: t('networkInference.columns.createdAt'),
      dataIndex: 'createdAt',
    },
    {
      title: t('networkInference.columns.operations'),
      slotName: 'operations',
    },
  ]);

  const customColumns = computed<TableColumnData[]>(() => [
    {
      title: t('networkInference.columns.endpoint'),
      dataIndex: 'endpointName',
      slotName: 'endpointName',
    },
    {
      title: t('networkInference.columns.service'),
      dataIndex: 'service',
      slotName: 'service',
    },
    {
      title: t('networkInference.columns.status'),
      dataIndex: 'status',
      slotName: 'status',
    },
    {
      title: t('networkInference.columns.billing'),
      dataIndex: 'billing',
    },
    {
      title: t('networkInference.columns.project'),
      dataIndex: 'project',
    },
    {
      title: t('networkInference.columns.createdAt'),
      dataIndex: 'createdAt',
    },
    {
      title: t('networkInference.columns.creator'),
      dataIndex: 'creator',
    },
    {
      title: t('networkInference.columns.operations'),
      slotName: 'operations',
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
    .cell-link {
      color: rgb(var(--primary-6));
      cursor: pointer;
      line-height: 20px;
    }

    .cell-stack {
      line-height: 20px;
    }

    .cell-sub {
      color: var(--color-text-3);
      font-size: 12px;
      line-height: 16px;
    }
  }
</style>
