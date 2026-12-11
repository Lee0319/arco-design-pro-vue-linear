<template>
  <div class="info-list">
    <div v-for="(item, idx) in items" :key="idx" class="info-item">
      <span class="info-label">{{ item.label }}</span>
      <span class="info-value">
        <template v-if="item.type === 'bool'">
          <icon-check-circle-fill v-if="item.ok" class="info-supported" />
          <icon-close-circle-fill v-else class="info-unsupported" />
        </template>
        <template v-else-if="item.type === 'speed'">
          <span class="info-speed">
            <span>{{ item.value }}</span>
            <a-divider direction="vertical" class="info-speed-divider" />
            <span>{{ item.secondary }}</span>
          </span>
        </template>
        <template v-else>
          <span class="info-text">{{ item.value }}</span>
          <a-tooltip v-if="item.copyable" :content="$t('networkPlaza.copy')">
            <icon-copy class="info-copy" @click="copy(item.value || '')" />
          </a-tooltip>
        </template>
      </span>
    </div>
  </div>
</template>

<script lang="ts" setup>
  import { Message } from '@arco-design/web-vue';
  import { useI18n } from 'vue-i18n';
  import type { InfoItem } from '../types';

  defineProps<{
    items: InfoItem[];
  }>();

  const { t } = useI18n();

  const copy = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      Message.success(t('networkPlaza.copySuccess'));
    } catch (e) {
      Message.error(t('networkPlaza.copyFailed'));
    }
  };
</script>

<style scoped lang="less">
  .info-list {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: 56px;
  }

  .info-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-height: 56px;
    font-size: 14px;
    border-bottom: 1px solid var(--color-border-2);
  }

  .info-label {
    flex: none;
    margin-right: 16px;
    color: var(--color-text-3);
  }

  .info-value {
    display: flex;
    align-items: center;
    min-width: 0;
    color: var(--color-text-1);
    text-align: right;
  }

  .info-text {
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }

  .info-supported {
    color: rgb(var(--green-6));
    font-size: 16px;
  }

  .info-unsupported {
    color: var(--color-text-3);
    font-size: 16px;
  }

  .info-speed {
    display: flex;
    align-items: center;
    font-weight: 500;
  }

  .info-speed-divider {
    margin: 0 12px;
  }

  .info-copy {
    margin-left: 8px;
    color: var(--color-text-3);
    cursor: pointer;

    &:hover {
      color: rgb(var(--primary-6));
    }
  }
</style>
