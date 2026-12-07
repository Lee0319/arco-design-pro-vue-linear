<template>
  <div class="container">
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
                <span>{{ record.modelId }}</span>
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
              <a-button type="primary">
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
  </div>
</template>

<script lang="ts" setup>
  import { computed, ref } from 'vue';
  import { useI18n } from 'vue-i18n';
  import { TableColumnData } from '@arco-design/web-vue';
  import type { QueryTabOption } from '@/components/business/types';
  import PageHeader from '@/components/business/page-header.vue';
  import RealtimeQuery from '@/components/business/realtime-query.vue';
  import { CUSTOM_SERVICE_LIST, PRESET_SERVICE_LIST } from './mock';

  const { t } = useI18n();

  const activeTab = ref('preset');
  const tabOptions = computed<QueryTabOption[]>(() => [
    { label: t('modelInference.tab.preset'), value: 'preset' },
    { label: t('modelInference.tab.custom'), value: 'custom' },
  ]);
  const presetKeyword = ref('');
  const customKeyword = ref('');

  const handlePresetSearch = (values: Record<string, any>) => {
    presetKeyword.value = String(values.keyword ?? '');
  };

  const handleCustomSearch = (values: Record<string, any>) => {
    customKeyword.value = String(values.keyword ?? '');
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
    CUSTOM_SERVICE_LIST.filter((item) => {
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
      slotName: 'service',
    },
    {
      title: t('modelInference.columns.modelId'),
      dataIndex: 'modelId',
      slotName: 'modelId',
    },
    {
      title: t('modelInference.columns.billing'),
      dataIndex: 'billing',
    },
    {
      title: t('modelInference.columns.project'),
      dataIndex: 'project',
    },
    {
      title: t('modelInference.columns.createdAt'),
      dataIndex: 'createdAt',
    },
    {
      title: t('modelInference.columns.operations'),
      slotName: 'operations',
    },
  ]);

  const customColumns = computed<TableColumnData[]>(() => [
    {
      title: t('modelInference.columns.endpoint'),
      dataIndex: 'endpointName',
      slotName: 'endpointName',
    },
    {
      title: t('modelInference.columns.service'),
      dataIndex: 'service',
      slotName: 'service',
    },
    {
      title: t('modelInference.columns.status'),
      dataIndex: 'status',
      slotName: 'status',
    },
    {
      title: t('modelInference.columns.billing'),
      dataIndex: 'billing',
    },
    {
      title: t('modelInference.columns.project'),
      dataIndex: 'project',
    },
    {
      title: t('modelInference.columns.createdAt'),
      dataIndex: 'createdAt',
    },
    {
      title: t('modelInference.columns.creator'),
      dataIndex: 'creator',
    },
    {
      title: t('modelInference.columns.operations'),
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
