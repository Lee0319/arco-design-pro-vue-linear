<template>
  <div class="tab-bar-container">
    <a-affix ref="affixRef" :offset-top="offsetTop">
      <div class="tags-wrap">
        <tab-item
          v-for="(tag, index) in tagList"
          :key="tag.fullPath"
          :index="index"
          :item-data="tag"
        />
      </div>
    </a-affix>
  </div>
</template>

<script lang="ts" setup>
  import { ref, computed, watch, onUnmounted } from 'vue';
  import type { RouteLocationNormalized } from 'vue-router';
  import {
    listenerRouteChange,
    removeRouteListener,
  } from '@/utils/route-listener';
  import { useAppStore, useTabBarStore } from '@/store';
  import tabItem from './tab-item.vue';

  const appStore = useAppStore();
  const tabBarStore = useTabBarStore();

  const affixRef = ref();
  const tagList = computed(() => {
    return tabBarStore.getTabList;
  });
  const offsetTop = computed(() => {
    return appStore.navbar ? 56 : 0;
  });

  watch(
    () => appStore.navbar,
    () => {
      affixRef.value.updatePosition();
    }
  );
  listenerRouteChange((route: RouteLocationNormalized) => {
    if (
      !route.meta.noAffix &&
      !tagList.value.some((tag) => tag.fullPath === route.fullPath)
    ) {
      tabBarStore.updateTabList(route);
    }
  }, true);

  onUnmounted(() => {
    removeRouteListener();
  });
</script>

<style scoped lang="less">
  // 只保留标签组：无底色、无分割线，左右留白与下方内容区一致
  .tab-bar-container {
    padding: 0 8px;

    .tags-wrap {
      height: 32px;
      white-space: nowrap;
      overflow-x: auto;
      overflow-y: hidden;

      :deep(.arco-tag) {
        display: inline-flex;
        align-items: center;
        margin-right: 6px;
        cursor: pointer;
        &:first-child {
          .arco-tag-close-btn {
            display: none;
          }
        }
      }
    }
  }
</style>
