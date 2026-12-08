<template>
  <div class="container container-fill">
    <a-card class="general-card" :bordered="false">
      <page-header :title="$t('menu.network.plaza')" :show-back="false" />

      <realtime-query
        search-key="keyword"
        tab-key="status"
        tab="all"
        :tab-options="tabOptions"
        :filters="[]"
        :show-actions="false"
        :search-placeholder="$t('networkPlaza.searchPlaceholder')"
        @search="handleQuery"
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
          <model-card
            :item="item"
            :active="activeId === item.id"
            @mouseenter="activeId = item.id"
            @mouseleave="activeId = ''"
            @open="openDetail"
            @detail="openDetail"
            @use="handleUse"
          />
        </a-col>
      </a-row>
      <a-empty
        v-else
        class="plaza-empty"
        :description="$t('networkPlaza.empty')"
      />
    </a-card>
  </div>
</template>

<script lang="ts" setup>
  import { computed, ref } from 'vue';
  import { Message } from '@arco-design/web-vue';
  import { useI18n } from 'vue-i18n';
  import { useRouter } from 'vue-router';
  import PageHeader from '@/components/business/page-header.vue';
  import RealtimeQuery from '@/components/business/realtime-query.vue';
  import ModelCard from './components/model-card.vue';
  import { MODEL_LIST, type ModelItem } from './mock';

  const { t } = useI18n();
  const router = useRouter();

  const keyword = ref('');
  const status = ref<'all' | ModelItem['status']>('all');
  const activeId = ref('');

  const tabOptions = computed(() =>
    [
      { label: 'networkPlaza.filter.all', value: 'all' },
      { label: 'networkPlaza.filter.normal', value: 'normal' },
      { label: 'networkPlaza.filter.abnormal', value: 'abnormal' },
      { label: 'networkPlaza.filter.undeployed', value: 'undeployed' },
    ].map((item) => ({ label: t(item.label), value: item.value }))
  );

  const handleQuery = (values: Record<string, any>) => {
    keyword.value = String(values.keyword ?? '');
    status.value = (values.status || 'all') as typeof status.value;
  };

  const filteredList = computed(() =>
    MODEL_LIST.filter((item) => {
      const matchKeyword =
        !keyword.value ||
        item.name.toLowerCase().includes(keyword.value.trim().toLowerCase());
      const matchStatus =
        status.value === 'all' || item.status === status.value;
      return matchKeyword && matchStatus;
    })
  );

  const openDetail = (item: ModelItem) => {
    router.push({ name: 'ModelPlazaDetail', params: { id: item.id } });
  };

  const handleUse = (item: ModelItem) => {
    Message.success(t('networkPlaza.useTodo', { name: item.name }));
  };
</script>

<style scoped lang="less">
  .plaza-empty {
    padding: 80px 0;
  }
</style>
