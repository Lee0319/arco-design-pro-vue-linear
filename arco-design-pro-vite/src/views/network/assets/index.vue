<template>
  <div class="container container-fill">
    <a-card class="general-card" :bordered="false">
      <page-header
        :title="t('networkAssets.title')"
        :subtitle="t('networkAssets.desc')"
        :show-back="false"
      />

      <realtime-query
        search-key="keyword"
        :search-placeholder="t('networkAssets.searchPlaceholder')"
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
          <a-card class="asset-card" hoverable>
            <a-space direction="vertical" fill :size="12">
              <a-space class="card-row" wrap fill>
                <a-space :size="8" align="center">
                  <span
                    class="asset-icon-badge"
                    :style="iconBadgeStyle(item.type)"
                  >
                    <component :is="typeIcon(item.type)" />
                  </span>
                  <a-typography-text class="asset-title" bold>{{
                    item.name
                  }}</a-typography-text>
                </a-space>
                <a-tag :color="typeColor(item.type)" size="small">
                  {{ t(`networkAssets.type.${item.type}`) }}
                </a-tag>
              </a-space>
              <a-descriptions
                :data="assetFields(item)"
                layout="inline-horizontal"
                :column="1"
              />
              <a-space class="card-row" fill>
                <a-typography-text type="secondary">
                  {{ t(`networkAssets.zone.${item.zone}`) }}
                </a-typography-text>
                <a-badge
                  :status="statusBadge(item.status)"
                  :text="t(`networkAssets.status.${item.status}`)"
                />
              </a-space>
            </a-space>
          </a-card>
        </a-col>
      </a-row>
      <a-empty
        v-else
        class="assets-empty"
        :description="t('networkAssets.empty')"
      />
    </a-card>
  </div>
</template>

<script lang="ts" setup>
  import { computed, ref } from 'vue';
  import { useI18n } from 'vue-i18n';
  import PageHeader from '@/components/business/page-header.vue';
  import RealtimeQuery from '@/components/business/realtime-query.vue';
  import type { QueryFilterField } from '@/components/business/types';
  import {
    ASSET_LIST,
    type AssetItem,
    type AssetStatus,
    type AssetType,
  } from './mock';

  const { t } = useI18n();

  const keyword = ref('');
  const typeFilter = ref('');

  const typeOptions = computed(() =>
    (['device', 'link', 'port', 'vlan', 'ipPool'] as const).map((value) => ({
      label: t(`networkAssets.type.${value}`),
      value,
    }))
  );

  const filterFields = computed<QueryFilterField[]>(() => [
    {
      key: 'type',
      label: t('networkAssets.filter.type'),
      type: 'select',
      options: typeOptions.value,
    },
  ]);

  const typeMap: Record<AssetType, { color: string; icon: string }> = {
    device: { color: 'blue', icon: 'IconComputer' },
    link: { color: 'green', icon: 'IconLink' },
    port: { color: 'purple', icon: 'IconCommon' },
    vlan: { color: 'orange', icon: 'IconTag' },
    ipPool: { color: 'cyan', icon: 'IconStorage' },
  };

  const statusMap: Record<
    AssetStatus,
    { badge: 'success' | 'normal' | 'warning' }
  > = {
    inUse: { badge: 'success' },
    idle: { badge: 'normal' },
    reserved: { badge: 'warning' },
  };

  const typeColor = (type: AssetType) => typeMap[type].color;
  const typeIcon = (type: AssetType) => typeMap[type].icon;
  const iconBadgeStyle = (type: AssetType) => {
    const { color } = typeMap[type];
    return {
      backgroundColor: `rgb(var(--${color}-6))`,
      color: 'var(--color-white)',
    };
  };
  const statusBadge = (status: AssetStatus) => statusMap[status].badge;

  const assetFields = (item: AssetItem) => [
    { label: t('networkAssets.card.identifier'), value: item.identifier },
    { label: t('networkAssets.card.detail'), value: item.detail },
  ];

  const handleSearch = (values: Record<string, any>) => {
    keyword.value = String(values.keyword ?? '');
    typeFilter.value = String(values.type ?? '');
  };

  const filteredList = computed(() =>
    ASSET_LIST.filter((item) => {
      const kw = keyword.value.trim().toLowerCase();
      if (
        kw &&
        ![item.name, item.identifier, item.detail].some((f) =>
          f.toLowerCase().includes(kw)
        )
      ) {
        return false;
      }
      if (typeFilter.value && item.type !== typeFilter.value) return false;
      return true;
    })
  );
</script>

<script lang="ts">
  export default {
    name: 'NetworkAssets',
  };
</script>

<style scoped lang="less">
  .asset-card {
    height: 100%;

    :deep(.arco-card-body .arco-space) {
      row-gap: 12px !important;
    }
  }

  .asset-title {
    font-size: 16px;
  }

  .card-row {
    justify-content: space-between;
  }

  .asset-icon-badge {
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

  .assets-empty {
    padding: 80px 0;
  }
</style>
