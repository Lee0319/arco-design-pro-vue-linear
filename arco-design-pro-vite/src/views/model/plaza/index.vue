<template>
  <div class="container">
    <a-card class="general-card plaza-card" :bordered="false">
      <div class="plaza-header">
        <h3 class="plaza-title">{{ $t('menu.model.plaza') }}</h3>
      </div>

      <div class="plaza-toolbar">
        <a-input
          v-model="keyword"
          class="plaza-search"
          allow-clear
          :placeholder="$t('modelPlaza.searchPlaceholder')"
        >
          <template #prefix>
            <icon-search />
          </template>
        </a-input>
        <a-radio-group v-model="status" type="button" class="plaza-filter">
          <a-radio
            v-for="item in statusOptions"
            :key="item.value"
            :value="item.value"
          >
            {{ $t(item.label) }}
          </a-radio>
        </a-radio-group>
      </div>

      <a-row v-if="filteredList.length" :gutter="[16, 16]">
        <a-col
          v-for="item in filteredList"
          :key="item.id"
          :xs="24"
          :sm="12"
          :lg="8"
          :xl="8"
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
        :description="$t('modelPlaza.empty')"
      />
    </a-card>
  </div>
</template>

<script lang="ts" setup>
  import { computed, ref } from 'vue';
  import { Message } from '@arco-design/web-vue';
  import { useI18n } from 'vue-i18n';
  import { useRouter } from 'vue-router';
  import ModelCard from './components/model-card.vue';
  import { MODEL_LIST, type ModelItem } from './mock';

  const { t } = useI18n();
  const router = useRouter();

  const keyword = ref('');
  const status = ref<'all' | ModelItem['status']>('all');
  const activeId = ref('');

  const statusOptions = [
    { label: 'modelPlaza.filter.all', value: 'all' },
    { label: 'modelPlaza.filter.normal', value: 'normal' },
    { label: 'modelPlaza.filter.abnormal', value: 'abnormal' },
    { label: 'modelPlaza.filter.undeployed', value: 'undeployed' },
  ];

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
    Message.success(t('modelPlaza.useTodo', { name: item.name }));
  };
</script>

<style scoped lang="less">
  .container {
    display: flex;
    flex-direction: column;
    height: 100%;
    overflow-y: auto;
  }

  .plaza-card {
    flex: 1;
  }

  .plaza-header {
    display: flex;
    align-items: center;
    height: 64px;
  }

  .plaza-title {
    margin: 0;
    color: var(--color-text-1);
    font-weight: 600;
    font-size: 20px;
  }

  .plaza-toolbar {
    display: flex;
    align-items: center;
    gap: 16px;
    padding-bottom: 20px;
  }

  .plaza-search {
    width: 320px;
  }

  // 状态筛选：文字不换行，避免「未部署」等按钮被压缩折行
  .plaza-filter {
    flex-shrink: 0;
    white-space: nowrap;

    :deep(.arco-radio-button-content) {
      white-space: nowrap;
    }
  }

  .plaza-empty {
    padding: 80px 0;
  }
</style>
