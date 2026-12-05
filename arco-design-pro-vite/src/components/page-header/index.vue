<template>
  <a-page-header
    class="page-header"
    :class="{ 'page-header-centered-extra': centerExtra }"
    :title="title"
    :show-back="showBack"
    @back="handleBack"
  >
    <template v-if="$slots.extra" #extra>
      <slot name="extra" />
    </template>
  </a-page-header>
</template>

<script lang="ts" setup>
  import { getCurrentInstance } from 'vue';
  import { useRouter } from 'vue-router';

  withDefaults(
    defineProps<{
      title?: string;
      // 是否展示返回按钮
      showBack?: boolean;
      // extra 内容是否在页头水平居中（如步骤条）
      centerExtra?: boolean;
    }>(),
    {
      title: '',
      showBack: true,
      centerExtra: false,
    }
  );

  const emit = defineEmits<{
    (e: 'back'): void;
  }>();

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
  // 页面纵向滚动时页头吸顶，背景与卡片一致避免内容透出
  .page-header {
    position: sticky;
    top: 0;
    z-index: 10;
    background-color: var(--color-bg-2);

    // 去掉左右内边距，标题与返回按钮对齐卡片内容
    :deep(.arco-page-header-wrapper) {
      padding-right: 0;
      padding-left: 0;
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
