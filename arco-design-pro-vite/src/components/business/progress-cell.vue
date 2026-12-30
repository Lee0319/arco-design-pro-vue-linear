<template>
  <div class="progress-cell">
    <a-progress :percent="normalized" size="small" />
  </div>
</template>

<script lang="ts" setup>
  import { computed } from 'vue';

  const props = withDefaults(
    defineProps<{
      // 0 - 100
      percent: number;
    }>(),
    { percent: 0 }
  );

  const normalized = computed(
    () => Math.min(Math.max(props.percent, 0), 100) / 100
  );
</script>

<script lang="ts">
  export default {
    name: 'ProgressCell',
  };
</script>

<style scoped lang="less">
  .progress-cell {
    display: flex;
    align-items: center;

    :deep(.arco-progress-line-text) {
      margin: 0 0 0 8px;
    }
  }
</style>
