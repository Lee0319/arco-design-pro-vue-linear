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
        <svg
          class="subsystem-icon"
          viewBox="0 0 18 18"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            fill="currentColor"
            d="M1.5 1.5h3v3h-3zM7.5 1.5h3v3h-3zM13.5 1.5h3v3h-3zM1.5 7.5h3v3h-3zM7.5 7.5h3v3h-3zM13.5 7.5h3v3h-3zM1.5 13.5h3v3h-3zM7.5 13.5h3v3h-3zM13.5 13.5h3v3h-3z"
          />
        </svg>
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

    // 九宫格图标：与 18px 图标同尺寸，颜色跟随按钮 currentColor
    .subsystem-icon {
      display: block;
      width: 18px;
      height: 18px;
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
