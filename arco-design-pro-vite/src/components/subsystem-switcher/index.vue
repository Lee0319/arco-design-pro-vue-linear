<template>
  <a-dropdown
    trigger="hover"
    position="bl"
    :mouse-enter-delay="80"
    @select="handleSelect"
  >
    <a-button
      class="subsystem-trigger"
      type="text"
      aria-label="switch subsystem"
    >
      <template #icon>
        <icon-menu />
      </template>
    </a-button>
    <template #content>
      <a-doption
        v-for="item in subsystems"
        :key="item.id"
        :value="item.id"
        class="subsystem-option"
        :class="{ 'subsystem-option-current': item.id === currentSubsystem.id }"
      >
        <template #icon>
          <img
            class="subsystem-option-logo"
            :src="item.logo || DEFAULT_SUBSYSTEM_LOGO"
            alt=""
          />
        </template>
        {{ t(item.locale) }}
      </a-doption>
    </template>
  </a-dropdown>
</template>

<script lang="ts" setup>
  import { useI18n } from 'vue-i18n';
  import useSubsystem from '@/hooks/subsystem';
  import { DEFAULT_SUBSYSTEM_LOGO } from '@/config/subsystems';

  const { t } = useI18n();
  const { subsystems, currentSubsystem, switchSubsystem } = useSubsystem();

  const handleSelect = (value?: string | number | Record<string, any>) => {
    if (typeof value !== 'string') return;
    switchSubsystem(value);
  };
</script>

<style scoped lang="less">
  .subsystem-trigger {
    width: 28px;
    height: 28px;
    padding: 0;
    border-radius: 4px;
    color: var(--color-text-2);

    :deep(.arco-icon) {
      width: 18px;
      height: 18px;
      font-size: 18px;
    }

    &:hover,
    &:focus,
    &:active {
      background-color: var(--color-fill-2);
      color: rgb(var(--primary-6));
    }
  }

  .subsystem-option-logo {
    width: 20px;
    height: 20px;
    object-fit: contain;
    display: block;
  }

  // 下拉渲染在 body 下，样式需走全局选择器
  :global(.subsystem-option) {
    height: 40px;
    line-height: 40px;
    font-size: 16px;
    font-weight: 600;

    .arco-dropdown-option-content {
      font-size: 16px;
      font-weight: 600;
    }
  }

  :global(.subsystem-option-current) {
    color: rgb(var(--primary-6));
  }
</style>
