<template>
  <div
    class="model-card"
    :class="{ 'model-card-active': active }"
    @click="$emit('open', item)"
  >
    <div class="model-card-header">
      <span class="model-icon" :style="{ backgroundColor: item.color }">
        {{ item.initial }}
      </span>
      <span class="model-name">{{ item.name }}</span>
      <span v-if="item.hot" class="model-hot">{{ $t('modelPlaza.hot') }}</span>
    </div>

    <div class="model-tags">
      <a-tag
        v-for="tag in item.capabilities"
        :key="tag"
        size="small"
        class="model-tag"
      >
        {{ tag }}
      </a-tag>
    </div>

    <div class="model-desc">{{ item.description }}</div>

    <div class="model-footer">
      <div v-if="!active" class="model-meta">
        {{ metaText }}
      </div>
      <div v-else class="model-actions">
        <a-button
          class="model-actions-detail"
          @click.stop="$emit('detail', item)"
        >
          {{ $t('modelPlaza.viewDetail') }}
        </a-button>
        <a-button-group class="model-actions-use">
          <a-button type="primary" @click.stop="$emit('use', item)">
            {{ $t('modelPlaza.useNow') }}
          </a-button>
          <a-dropdown trigger="click" position="br">
            <a-button
              type="primary"
              class="model-actions-more"
              @click.stop
            >
              <icon-down />
            </a-button>
            <template #content>
              <a-doption>{{ $t('modelPlaza.apiDoc') }}</a-doption>
              <a-doption>{{ $t('modelPlaza.addToFavorite') }}</a-doption>
            </template>
          </a-dropdown>
        </a-button-group>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
  import { computed } from 'vue';
  import { useI18n } from 'vue-i18n';
  import type { ModelItem } from '../mock';

  const props = defineProps<{
    item: ModelItem;
    active: boolean;
  }>();

  defineEmits<{
    (e: 'open', item: ModelItem): void;
    (e: 'detail', item: ModelItem): void;
    (e: 'use', item: ModelItem): void;
  }>();

  const { t } = useI18n();

  // 来源 · 更新时间 · 版本数
  const metaText = computed(
    () =>
      `@${props.item.provider} · ${props.item.updatedAt} ${t(
        'modelPlaza.updated'
      )} · ${props.item.versionCount} ${t('modelPlaza.versions')}`
  );
</script>

<style scoped lang="less">
  .model-card {
    display: flex;
    flex-direction: column;
    height: 100%;
    padding: 16px;
    background-color: var(--color-bg-2);
    border: 1px solid var(--color-border-2);
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.2s;

    &:hover,
    &.model-card-active {
      border-color: rgb(var(--primary-5));
      box-shadow: 0 2px 10px rgb(var(--primary-1));
    }
  }

  .model-card-header {
    display: flex;
    align-items: center;
  }

  .model-icon {
    display: inline-flex;
    flex: none;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    margin-right: 12px;
    border-radius: 10px;
    color: #fff;
    font-weight: 600;
    font-size: 18px;
  }

  .model-name {
    overflow: hidden;
    color: var(--color-text-1);
    font-weight: 600;
    font-size: 16px;
    white-space: nowrap;
    text-overflow: ellipsis;
  }

  .model-hot {
    flex: none;
    height: 20px;
    margin-left: 8px;
    padding: 0 6px;
    border-radius: 2px;
    background-color: rgb(var(--orange-2));
    color: rgb(var(--orange-6));
    font-size: 12px;
    line-height: 20px;
  }

  .model-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 16px;
  }

  .model-tag {
    border-radius: 2px;
  }

  .model-desc {
    display: -webkit-box;
    min-height: 44px;
    margin-top: 12px;
    overflow: hidden;
    color: var(--color-text-2);
    font-size: 13px;
    line-height: 22px;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
  }

  .model-footer {
    margin-top: auto;
    padding-top: 20px;
  }

  .model-meta {
    color: var(--color-text-3);
    font-size: 12px;
    line-height: 32px;
    white-space: nowrap;
    text-overflow: ellipsis;
    overflow: hidden;
  }

  .model-actions {
    display: flex;
    gap: 8px;
  }

  .model-actions-detail {
    flex: 1;
  }

  .model-actions-use {
    flex: 1;
  }

  .model-actions-more {
    padding: 0 8px;
  }

  // 主按钮组里的次要按钮拉开一点视觉分隔
  :deep(.arco-btn-group) {
    .arco-btn + .arco-btn {
      border-left: 1px solid rgb(var(--primary-5));
    }
  }
</style>
