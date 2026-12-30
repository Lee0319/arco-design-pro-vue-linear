<template>
  <a-modal
    :visible="visible"
    :title="title"
    :width="width"
    title-align="start"
    unmount-on-close
    :footer="false"
    @cancel="handleClose"
  >
    <div class="detail-modal-body">
      <slot />
    </div>
  </a-modal>
</template>

<script lang="ts" setup>
  withDefaults(
    defineProps<{
      visible: boolean;
      title?: string;
      width?: number;
    }>(),
    {
      title: '',
      width: 560,
    }
  );

  const emit = defineEmits<{
    (e: 'update:visible', value: boolean): void;
    (e: 'close'): void;
  }>();

  const handleClose = () => {
    emit('update:visible', false);
    emit('close');
  };
</script>

<script lang="ts">
  export default {
    name: 'DetailModal',
  };
</script>

<style scoped lang="less">
  .detail-modal-body :deep(.arco-descriptions-body) {
    padding-bottom: 8px;
  }
</style>
