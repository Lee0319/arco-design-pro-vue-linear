<template>
  <a-dropdown trigger="click" @select="handleSelect">
    <a-button class="subsystem-trigger" type="text">
      <template #icon>
        <component :is="currentSubsystem.icon" />
      </template>
      <span class="subsystem-trigger-name">{{
        t(currentSubsystem.locale)
      }}</span>
      <icon-down class="subsystem-trigger-arrow" />
    </a-button>
    <template #content>
      <a-doption
        v-for="item in subsystems"
        :key="item.id"
        :value="item.id"
        :class="{ 'subsystem-option-current': item.id === currentSubsystem.id }"
      >
        <template #icon>
          <icon-check v-if="item.id === currentSubsystem.id" />
          <component :is="item.icon" v-else />
        </template>
        {{ t(item.locale) }}
      </a-doption>
    </template>
  </a-dropdown>
</template>

<script lang="ts" setup>
  import { useI18n } from 'vue-i18n';
  import useSubsystem from '@/hooks/subsystem';

  const { t } = useI18n();
  const { subsystems, currentSubsystem, switchSubsystem } = useSubsystem();

  const handleSelect = (value?: string | number | Record<string, any>) => {
    if (typeof value !== 'string') return;
    switchSubsystem(value);
  };
</script>

<style scoped lang="less">
  .subsystem-trigger {
    height: 32px;
    padding: 0 8px;
    border-radius: 16px;
    color: var(--color-text-1);
    font-size: 14px;

    :deep(.arco-icon) {
      font-size: 16px;
    }

    &:hover,
    &:focus,
    &:active {
      background-color: var(--color-fill-2);
    }
  }

  .subsystem-trigger-name {
    margin: 0 4px 0 6px;
    white-space: nowrap;
  }

  .subsystem-trigger-arrow {
    font-size: 12px;
    color: var(--color-text-3);
  }
</style>
