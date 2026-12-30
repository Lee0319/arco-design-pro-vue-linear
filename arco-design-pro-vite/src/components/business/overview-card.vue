<template>
  <a-card class="overview-card general-card">
    <template #title>
      <a-space :size="8">
        <component :is="icon" v-if="icon" />
        <span>{{ title }}</span>
        <a-tag v-if="tag" size="small">{{ tag }}</a-tag>
      </a-space>
    </template>
    <template v-if="link" #extra>
      <a-button type="text" size="small" @click="emit('link')">
        <template #icon>
          <icon-arrow-right />
        </template>
      </a-button>
    </template>
    <slot />
  </a-card>
</template>

<script lang="ts" setup>
  withDefaults(
    defineProps<{
      title: string;
      // 卡片头左侧图标（Arco 图标组件名）
      icon?: string;
      // 标题右侧的说明标签
      tag?: string;
      // 是否展示右上角的跳转按钮
      link?: boolean;
    }>(),
    {
      icon: '',
      tag: '',
      link: true,
    }
  );

  const emit = defineEmits<{
    (e: 'link'): void;
  }>();
</script>

<script lang="ts">
  export default {
    name: 'OverviewCard',
  };
</script>

<style scoped lang="less">
  // 仅做栅格等高，卡片外观全部交给主题包
  .overview-card {
    height: 100%;
  }
</style>
