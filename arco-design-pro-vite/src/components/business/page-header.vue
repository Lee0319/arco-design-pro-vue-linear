<template>
  <div class="page-header-bar">
    <a-page-header
      class="page-header"
      :class="{ 'page-header-centered-extra': centerExtra }"
      :title="title"
      :subtitle="subtitle"
      :show-back="showBack"
      @back="handleBack"
    >
      <template v-if="$slots.extra" #extra>
        <slot name="extra" />
      </template>
    </a-page-header>

    <!-- 页头下方的 Tab 切换，未传 tabOptions 时不展示 -->
    <a-tabs
      v-if="tabOptions.length"
      class="page-header-tabs"
      :active-key="tab"
      :size="tabSize"
      @change="handleTabChange"
    >
      <a-tab-pane
        v-for="item in tabOptions"
        :key="item.value"
        :title="item.label"
      />
    </a-tabs>
  </div>
</template>

<script lang="ts" setup>
  import { getCurrentInstance } from 'vue';
  import { useRouter } from 'vue-router';
  import type { QueryTabOption } from './types';

  withDefaults(
    defineProps<{
      title?: string;
      // 标题右侧的说明文案（Arco page-header 自带的 subtitle 位）
      subtitle?: string;
      // 是否展示返回按钮
      showBack?: boolean;
      // extra 内容是否在页头水平居中（如步骤条）
      centerExtra?: boolean;
      // 页头下方的 Tab 项，为空时不渲染 Tab
      tabOptions?: QueryTabOption[];
      // 当前激活的 Tab
      tab?: string;
      // Tab 尺寸
      tabSize?: 'mini' | 'small' | 'medium' | 'large';
    }>(),
    {
      title: '',
      subtitle: '',
      showBack: true,
      centerExtra: false,
      tabOptions: () => [],
      tab: '',
      tabSize: 'large',
    }
  );

  const emit = defineEmits<{
    (e: 'back'): void;
    (e: 'update:tab', value: string): void;
  }>();

  const handleTabChange = (key: string | number) => {
    emit('update:tab', String(key));
  };

  const router = useRouter();
  const instance = getCurrentInstance();

  // 父组件监听 @back 时交给父组件处理，否则默认路由后退
  const handleBack = () => {
    const hasListener = Boolean(
      instance?.vnode.props && 'onBack' in instance.vnode.props
    );
    if (hasListener) {
      emit('back');
      return;
    }
    router.back();
  };
</script>

<script lang="ts">
  export default {
    name: 'PageHeader',
  };
</script>

<style scoped lang="less">
  // 页头与 Tab 一起吸顶，背景与卡片一致避免内容透出
  .page-header-bar {
    position: sticky;
    top: 0;
    z-index: 10;
    background-color: var(--color-bg-2);
  }

  .page-header {
    background-color: var(--color-bg-2);

    // 去掉左右内边距，标题与返回按钮对齐卡片内容
    :deep(.arco-page-header-wrapper) {
      padding-right: 0;
      padding-left: 0;
    }
  }

  // Tab 紧贴页头标题
  .page-header-tabs {
    margin-top: -16px;
    // 内容区留白改用 margin，避免多出一块自带背景的空内容区
    margin-bottom: 20px;

    // Tab 只承载切换，面板内容由页面自己渲染：隐藏空内容区且不设背景
    :deep(.arco-tabs-content) {
      display: none;
      background-color: transparent;
    }
  }

  // extra 区域绝对居中，用于放置步骤条等居中内容
  .page-header-centered-extra {
    :deep(.arco-page-header-header) {
      position: relative;
    }

    :deep(.arco-page-header-extra) {
      position: absolute;
      left: 50%;
      transform: translateX(-50%);
    }
  }
</style>
