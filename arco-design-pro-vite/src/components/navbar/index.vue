<template>
  <div class="navbar">
    <div class="left-side" :class="{ 'left-side-collapsed': menuCollapse }">
      <a-space>
        <SubsystemSwitcher />
        <img class="navbar-logo" alt="logo" :src="logo" />
        <a-typography-title
          :style="{ margin: 0, fontSize: '18px', whiteSpace: 'nowrap' }"
          :heading="5"
        >
          {{ t(currentSubsystem.locale) }}
        </a-typography-title>
        <icon-menu-fold
          v-if="!topMenu && appStore.device === 'mobile'"
          style="font-size: 22px; cursor: pointer"
          @click="toggleDrawerMenu"
        />
      </a-space>
    </div>
    <div class="center-side">
      <Menu v-if="topMenu" mode="horizontal" />
    </div>
    <ul class="right-side">
      <li>
        <a-tooltip :content="$t('settings.search')">
          <a-button class="nav-btn" type="outline" :shape="'circle'">
            <template #icon>
              <icon-search />
            </template>
          </a-button>
        </a-tooltip>
      </li>
      <li>
        <a-tooltip :content="$t('settings.language')">
          <a-button
            class="nav-btn"
            type="outline"
            :shape="'circle'"
            @click="setDropDownVisible"
          >
            <template #icon>
              <icon-language />
            </template>
          </a-button>
        </a-tooltip>
        <a-dropdown trigger="click" @select="changeLocale as any">
          <div ref="triggerBtn" class="trigger-btn"></div>
          <template #content>
            <a-doption
              v-for="item in locales"
              :key="item.value"
              :value="item.value"
            >
              <template #icon>
                <icon-check v-show="item.value === currentLocale" />
              </template>
              {{ item.label }}
            </a-doption>
          </template>
        </a-dropdown>
      </li>
      <li>
        <a-tooltip
          :content="
            theme === 'light'
              ? $t('settings.navbar.theme.toDark')
              : $t('settings.navbar.theme.toLight')
          "
        >
          <a-button
            class="nav-btn"
            type="outline"
            :shape="'circle'"
            @click="handleToggleTheme"
          >
            <template #icon>
              <icon-moon-fill v-if="theme === 'dark'" />
              <icon-sun-fill v-else />
            </template>
          </a-button>
        </a-tooltip>
      </li>
      <li>
        <a-tooltip :content="$t('settings.navbar.alerts')">
          <div class="message-box-trigger">
            <a-badge :count="9" dot>
              <a-button
                class="nav-btn"
                type="outline"
                :shape="'circle'"
                @click="setPopoverVisible"
              >
                <icon-notification />
              </a-button>
            </a-badge>
          </div>
        </a-tooltip>
        <a-popover
          trigger="click"
          :arrow-style="{ display: 'none' }"
          :content-style="{ padding: 0, minWidth: '400px' }"
          content-class="message-popover"
        >
          <div ref="refBtn" class="ref-btn"></div>
          <template #content>
            <message-box />
          </template>
        </a-popover>
      </li>
      <li>
        <a-tooltip
          :content="
            isFullscreen
              ? $t('settings.navbar.screen.toExit')
              : $t('settings.navbar.screen.toFull')
          "
        >
          <a-button
            class="nav-btn"
            type="outline"
            :shape="'circle'"
            @click="toggleFullScreen"
          >
            <template #icon>
              <icon-fullscreen-exit v-if="isFullscreen" />
              <icon-fullscreen v-else />
            </template>
          </a-button>
        </a-tooltip>
      </li>
      <li>
        <a-tooltip :content="$t('settings.title')">
          <a-button
            class="nav-btn"
            type="outline"
            :shape="'circle'"
            @click="setVisible"
          >
            <template #icon>
              <icon-settings />
            </template>
          </a-button>
        </a-tooltip>
      </li>
      <li>
        <a-dropdown trigger="click">
          <a-avatar
            :size="32"
            :style="{
              marginRight: '8px',
              cursor: 'pointer',
              backgroundColor: 'rgb(var(--primary-1))',
              color: 'rgb(var(--color-text-1))',
            }"
          >
            <icon-user />
          </a-avatar>
          <template #content>
            <a-doption>
              <a-space @click="switchRoles">
                <icon-tag />
                <span>
                  {{ $t('messageBox.switchRoles') }}
                </span>
              </a-space>
            </a-doption>
            <a-doption>
              <a-space @click="$router.push({ name: 'Info' })">
                <icon-user />
                <span>
                  {{ $t('messageBox.userCenter') }}
                </span>
              </a-space>
            </a-doption>
            <a-doption>
              <a-space @click="$router.push({ name: 'Setting' })">
                <icon-settings />
                <span>
                  {{ $t('messageBox.userSettings') }}
                </span>
              </a-space>
            </a-doption>
            <a-doption>
              <a-space @click="handleLogout">
                <icon-export />
                <span>
                  {{ $t('messageBox.logout') }}
                </span>
              </a-space>
            </a-doption>
          </template>
        </a-dropdown>
      </li>
    </ul>
  </div>
</template>

<script lang="ts" setup>
  import { computed, ref, inject } from 'vue';
  import { Message } from '@arco-design/web-vue';
  import { useDark, useToggle, useFullscreen } from '@vueuse/core';
  import { useAppStore, useUserStore } from '@/store';
  import { LOCALE_OPTIONS } from '@/locale';
  import { useI18n } from 'vue-i18n';
  import useLocale from '@/hooks/locale';
  import useUser from '@/hooks/user';
  import useSubsystem from '@/hooks/subsystem';
  import { DEFAULT_SUBSYSTEM_LOGO } from '@/config/subsystems';
  import Menu from '@/components/menu/index.vue';
  import SubsystemSwitcher from '@/components/subsystem-switcher/index.vue';
  import MessageBox from '../message-box/index.vue';

  const { t } = useI18n();
  const { currentSubsystem } = useSubsystem();
  const logo = computed(
    () => currentSubsystem.value.logo || DEFAULT_SUBSYSTEM_LOGO
  );

  const appStore = useAppStore();
  // 与左侧菜单的折叠状态保持一致（移动端菜单恒为展开态）
  const menuCollapse = computed(
    () => appStore.device === 'desktop' && appStore.menuCollapse
  );
  const userStore = useUserStore();
  const { logout } = useUser();
  const { changeLocale, currentLocale } = useLocale();
  const { isFullscreen, toggle: toggleFullScreen } = useFullscreen();
  const locales = [...LOCALE_OPTIONS];
  const theme = computed(() => {
    return appStore.theme;
  });
  const topMenu = computed(() => appStore.topMenu && appStore.menu);
  const isDark = useDark({
    selector: 'body',
    attribute: 'arco-theme',
    valueDark: 'dark',
    valueLight: 'light',
    storageKey: 'arco-theme',
    onChanged(dark: boolean) {
      // overridden default behavior
      appStore.toggleTheme(dark);
    },
  });
  const toggleTheme = useToggle(isDark);
  const handleToggleTheme = () => {
    toggleTheme();
  };
  const setVisible = () => {
    appStore.updateSettings({ globalSettings: true });
  };
  const refBtn = ref();
  const triggerBtn = ref();
  const setPopoverVisible = () => {
    const event = new MouseEvent('click', {
      view: window,
      bubbles: true,
      cancelable: true,
    });
    refBtn.value.dispatchEvent(event);
  };
  const handleLogout = () => {
    logout();
  };
  const setDropDownVisible = () => {
    const event = new MouseEvent('click', {
      view: window,
      bubbles: true,
      cancelable: true,
    });
    triggerBtn.value.dispatchEvent(event);
  };
  const switchRoles = async () => {
    const res = await userStore.switchRoles();
    Message.success(res as string);
  };
  const toggleDrawerMenu = inject('toggleDrawerMenu') as () => void;
</script>

<style scoped lang="less">
  .navbar {
    display: flex;
    justify-content: space-between;
    height: 100%;
    background-color: transparent;
  }

  .left-side {
    display: flex;
    align-items: center;
    padding-left: 20px;
    transition: padding-left 0.2s;
  }

  // 菜单折叠后侧栏宽 48px，汉堡按钮 28px，收起时用 12px 内边距微调视觉位置
  .left-side-collapsed {
    padding-left: 12px;
  }

  // 汉堡与 LOGO 的间距：a-space 自带 8px，再补 8px 凑成 16px
  .left-side :deep(.subsystem-trigger) {
    margin-right: 8px;
  }

  // 不同子系统的 LOGO 原始尺寸不一致，统一成 24×24，避免切换时导航栏跳动
  .navbar-logo {
    width: 24px;
    height: 24px;
    object-fit: contain;
  }

  .center-side {
    flex: 1;
  }

  // Arco 横向菜单按 60px 头部设计，这里导航栏是 56px：上下内边距 12px，
  // 选中态不显示下划线，避免撑出纵向滚动条
  .center-side :deep(.arco-menu-inner) {
    padding: 12px 20px;
  }

  // 顶部菜单一级项文字 16px（子系统项为 menu-item，「…」溢出项为 pop-header）
  .center-side :deep(.arco-menu-item),
  .center-side :deep(.arco-menu-pop-header) {
    font-size: 16px;
  }

  .center-side :deep(.arco-menu-selected-label) {
    display: none;
  }

  // 下拉菜单项下方 16px 的悬停过渡区同步收窄，它会把内层撑出滚动条
  .center-side :deep(.arco-menu-pop::after) {
    bottom: -12px;
    height: 12px;
  }

  .right-side {
    display: flex;
    padding-right: 20px;
    list-style: none;
    :deep(.locale-select) {
      border-radius: 20px;
    }
    li {
      display: flex;
      align-items: center;
      padding: 0 8px;
    }

    a {
      color: var(--color-text-1);
      text-decoration: none;
    }

    // 通知红点内收一点，别贴到按钮圆角外
    :deep(.arco-badge-dot) {
      top: 8px;
      right: 8px;
    }
    .nav-btn {
      border-width: 0;
      box-shadow: none !important;
      background-color: transparent;
      color: var(--color-text-2);
      font-size: 18px;

      // 图标统一 18×18
      :deep(.arco-icon) {
        width: 18px;
        height: 18px;
      }

      &:hover,
      &:focus,
      &:active {
        background-color: transparent;
        border-color: transparent;
        box-shadow: none;
        color: rgb(var(--primary-6));
      }
    }
    .trigger-btn,
    .ref-btn {
      position: absolute;
      bottom: 14px;
    }
    .trigger-btn {
      margin-left: 14px;
    }
  }
</style>

<style lang="less">
  .message-popover {
    .arco-popover-content {
      margin-top: 0;
    }
  }
</style>
