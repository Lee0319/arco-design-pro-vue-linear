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
          :xl="6"
        >
          <a-card class="asset-card" hoverable>
            <a-space direction="vertical" fill :size="12">
              <a-space justify="space-between" wrap>
                <a-typography-text bold>{{ item.name }}</a-typography-text>
                <a-tag :color="typeColor(item.type)" size="small">
                  {{ t(`networkAssets.type.${item.type}`) }}
                </a-tag>
              </a-space>
              <a-space direction="vertical" :size="4" fill>
                <a-typography-text type="secondary">
                  {{ t('networkAssets.card.identifier') }}：{{
                    item.identifier
                  }}
                </a-typography-text>
                <a-typography-text type="secondary">{{
                  item.detail
                }}</a-typography-text>
              </a-space>
              <a-space justify="space-between">
                <a-badge
                  :status="statusBadge(item.status)"
                  :text="t(`networkAssets.status.${item.status}`)"
                />
                <a-typography-text type="secondary">
                  {{ t(`networkAssets.zone.${item.zone}`) }}
                </a-typography-text>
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
  import { ASSET_LIST, type AssetStatus, type AssetType } from './mock';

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

  const typeMap: Record<AssetType, { color: string }> = {
    device: { color: 'blue' },
    link: { color: 'green' },
    port: { color: 'purple' },
    vlan: { color: 'orange' },
    ipPool: { color: 'cyan' },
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
  const statusBadge = (status: AssetStatus) => statusMap[status].badge;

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
  }

  .assets-empty {
    padding: 80px 0;
  }
</style>
