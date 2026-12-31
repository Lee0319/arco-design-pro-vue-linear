<template>
  <div class="container container-fill">
    <a-card class="general-card" :bordered="false">
      <page-header
        :title="t('networkTemplates.title')"
        :subtitle="t('networkTemplates.desc')"
        :show-back="false"
      />

      <realtime-query
        search-key="keyword"
        :search-placeholder="t('networkTemplates.searchPlaceholder')"
        :show-tabs="false"
        :show-actions="false"
        :filters="filterFields"
        @search="handleSearch"
      />

      <a-row v-if="filteredList.length" :gutter="[20, 20]">
        <a-col
          v-for="item in filteredList"
          :key="item.id"
          :xs="24"
          :sm="12"
          :md="12"
          :lg="8"
          :xl="8"
          :xxl="6"
        >
          <a-card class="tpl-card" hoverable>
            <a-space direction="vertical" fill :size="12">
              <a-space class="card-row" wrap fill>
                <a-space :size="8" align="center">
                  <span
                    class="tpl-icon-badge"
                    :style="iconBadgeStyle(item.type)"
                  >
                    <component :is="typeIcon(item.type)" />
                  </span>
                  <a-typography-text class="tpl-title" bold>{{
                    item.name
                  }}</a-typography-text>
                </a-space>
                <a-tag :color="typeColor(item.type)" size="small">
                  {{ t(`networkTemplates.type.${item.type}`) }}
                </a-tag>
              </a-space>
              <a-typography-text type="secondary">{{
                item.summary
              }}</a-typography-text>
              <a-descriptions
                :data="tplFields(item)"
                layout="inline-horizontal"
                :column="1"
              />
              <a-space class="card-row" fill align="center">
                <a-typography-text type="secondary">
                  {{ t('networkTemplates.card.updatedAt') }}：{{ item.updatedAt }}
                </a-typography-text>
                <a-button type="text" size="medium" @click="handleCopy(item)">
                  {{ t('networkTemplates.actions.copy') }}
                </a-button>
              </a-space>
            </a-space>
          </a-card>
        </a-col>
      </a-row>
      <a-empty
        v-else
        class="tpl-empty"
        :description="t('networkTemplates.empty')"
      />
    </a-card>
  </div>
</template>

<script lang="ts" setup>
  import { computed, ref } from 'vue';
  import { Message } from '@arco-design/web-vue';
  import { useI18n } from 'vue-i18n';
  import PageHeader from '@/components/business/page-header.vue';
  import RealtimeQuery from '@/components/business/realtime-query.vue';
  import type { QueryFilterField } from '@/components/business/types';
  import { TEMPLATE_LIST, type TemplateItem, type TemplateType } from './mock';

  const { t } = useI18n();

  const keyword = ref('');
  const typeFilter = ref('');

  const typeOptions = computed(() =>
    (['cli', 'netconf', 'rest'] as const).map((value) => ({
      label: t(`networkTemplates.type.${value}`),
      value,
    }))
  );

  const filterFields = computed<QueryFilterField[]>(() => [
    {
      key: 'type',
      label: t('networkTemplates.filter.type'),
      type: 'select',
      options: typeOptions.value,
    },
  ]);

  const typeMap: Record<TemplateType, { color: string; icon: string }> = {
    cli: { color: 'blue', icon: 'IconCommand' },
    netconf: { color: 'purple', icon: 'IconSettings' },
    rest: { color: 'green', icon: 'IconCode' },
  };

  const typeColor = (type: TemplateType) => typeMap[type].color;
  const typeIcon = (type: TemplateType) => typeMap[type].icon;
  const iconBadgeStyle = (type: TemplateType) => {
    const { color } = typeMap[type];
    return {
      backgroundColor: `rgb(var(--${color}-6))`,
      color: 'var(--color-white)',
    };
  };

  const tplFields = (item: TemplateItem) => [
    { label: t('networkTemplates.card.usage'), value: String(item.usageCount) },
  ];

  const handleSearch = (values: Record<string, any>) => {
    keyword.value = String(values.keyword ?? '');
    typeFilter.value = String(values.type ?? '');
  };

  const filteredList = computed(() =>
    TEMPLATE_LIST.filter((item) => {
      const kw = keyword.value.trim().toLowerCase();
      if (
        kw &&
        ![item.name, item.summary].some((f) => f.toLowerCase().includes(kw))
      ) {
        return false;
      }
      if (typeFilter.value && item.type !== typeFilter.value) return false;
      return true;
    })
  );

  const handleCopy = (item: TemplateItem) => {
    Message.success(t('networkTemplates.copy.success', { name: item.name }));
  };
</script>

<script lang="ts">
  export default {
    name: 'NetworkTemplates',
  };
</script>

<style scoped lang="less">
  .tpl-card {
    height: 100%;

    :deep(.arco-card-body .arco-space) {
      row-gap: 12px !important;
    }
  }

  .tpl-title {
    font-size: 16px;
  }

  .tpl-icon-badge {
    width: 24px;
    height: 24px;
    flex: none;
    border-radius: 50%;
    display: inline-flex;
    align-items: center;
    justify-content: center;

    :deep(.arco-icon) {
      font-size: 14px;
    }
  }

  .card-row {
    justify-content: space-between;
  }

  .tpl-empty {
    padding: 80px 0;
  }
</style>
