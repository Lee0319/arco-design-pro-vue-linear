<template>
  <div
    class="model-card"
    :class="{ 'model-card-active': showActions }"
    @click="$emit('open', item)"
  >
    <div class="model-card-header">
      <span class="model-icon" :style="{ backgroundColor: item.color }">
        {{ item.initial }}
      </span>
      <span class="model-name">{{ item.name }}</span>
      <span v-if="item.hot" class="model-hot">{{ $t('networkPlaza.hot') }}</span>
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
      <div v-if="!showActions" class="model-meta">
        {{ metaText }}
      </div>
      <div v-else class="model-actions">
        <a-button
          class="model-actions-detail"
          @click.stop="$emit('detail', item)"
        >
          {{ $t('networkPlaza.viewDetail') }}
        </a-button>
        <a-button-group class="model-actions-use">
          <a-button type="primary" @click.stop="$emit('use', item)">
            {{ $t('networkPlaza.useNow') }}
          </a-button>
          <a-dropdown
            trigger="hover"
            position="br"
            @popup-visible-change="menuVisible = $event"
          >
            <a-button
              type="primary"
              class="model-actions-more"
              @click.stop
            >
              <icon-down />
            </a-button>
            <template #content>
              <a-doption>{{ $t('networkPlaza.apiDoc') }}</a-doption>
              <a-doption>{{ $t('networkPlaza.addToFavorite') }}</a-doption>
            </template>
          </a-dropdown>
        </a-button-group>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
  import { computed, ref } from 'vue';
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

  // 下拉菜单展开时鼠标已离开卡片，需继续显示操作区，否则菜单随按钮一起卸载
  const menuVisible = ref(false);
  const showActions = computed(() => props.active || menuVisible.value);

  // 来源 · 更新时间 · 版本数
  const metaText = computed(
    () =>
      `@${props.item.provider} · ${props.item.updatedAt} ${t(
        'networkPlaza.updated'
      )} · ${props.item.versionCount} ${t('networkPlaza.versions')}`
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
    font-size: 20px;
    white-space: nowrap;
    text-overflow: ellipsis;
  }

  .model-hot {
    flex: none;
    height: 20px;
    margin-left: 8px;
    padding: 1px 4px;
    border: 0;
    color: var(--color-white);
    background-color: rgb(var(--orange-6));
    border-radius: 4px;
    font-size: 12px;
    line-height: 18px;
  }

  .model-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 16px;
  }

  // 能力标签：页内覆盖 Arco 默认灰底，带上 .arco-tag-checked 压过暗色默认白字
  .model-tag.arco-tag-checked {
    padding: 1px 4px;
    border: 0;
    border-radius: 4px;
    color: rgb(var(--primary-6));
    background-color: rgba(var(--primary-6), 0.1);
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

    :deep(.arco-btn:first-child) {
      flex: 1;
    }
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
