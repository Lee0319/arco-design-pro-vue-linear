<template>
  <a-layout
    class="layout"
    :class="[`menu-${appStore.menuVariant}`, { mobile: appStore.hideMenu }]"
  >
    <div v-if="navbar" class="layout-navbar">
      <NavBar />
    </div>
    <a-layout>
      <a-layout>
        <a-layout-sider
          v-if="renderMenu"
          v-show="!hideMenu"
          class="layout-sider"
          breakpoint="xl"
          :collapsed="collapsed"
          :collapsible="true"
          :width="menuWidth"
          :style="siderStyle"
          :hide-trigger="true"
          @collapse="setCollapsed"
        >
          <div class="menu-wrapper">
            <Menu mode="vertical" />
          </div>
        </a-layout-sider>
        <a-drawer
          v-if="hideMenu"
          :visible="drawerVisible"
          placement="left"
          :footer="false"
          mask-closable
          :closable="false"
          @cancel="drawerCancel"
        >
          <Menu mode="vertical" />
        </a-drawer>
        <a-layout class="layout-content" :style="paddingStyle">
          <TabBar v-if="appStore.tabBar" />
          <a-layout-content>
            <PageLayout />
          </a-layout-content>
        </a-layout>
      </a-layout>
    </a-layout>
  </a-layout>
</template>

<script lang="ts" setup>
  import { ref, computed, watch, provide, onMounted } from 'vue';
  import { useRouter, useRoute } from 'vue-router';
  import { useAppStore, useUserStore } from '@/store';
  import NavBar from '@/components/navbar/index.vue';
  import Menu from '@/components/menu/index.vue';
  import TabBar from '@/components/tab-bar/index.vue';
  import usePermission from '@/hooks/permission';
  import useResponsive from '@/hooks/responsive';
  import PageLayout from './page-layout.vue';

  const isInit = ref(false);
  const appStore = useAppStore();
  const userStore = useUserStore();
  const router = useRouter();
  const route = useRoute();
  const permission = usePermission();
  useResponsive(true);
  const navbarHeight = '56px';
  const navbar = computed(() => appStore.navbar);
  const renderMenu = computed(() => appStore.menu);
  const hideMenu = computed(() => appStore.hideMenu);
  const menuWidth = computed(() => {
    return appStore.menuCollapse ? 48 : appStore.menuWidth;
  });
  // 菜单外观（menuVariant）：sidebar 贴边 / floating 浮动 / inset 内嵌
  const isFloating = computed(() => appStore.menuVariant === 'floating');
  const siderStyle = computed(() => {
    if (isFloating.value) {
      const top = navbar.value ? 56 : 8;
      return { top: `${top}px`, height: `calc(100% - ${top + 8}px)` };
    }
    return { paddingTop: navbar.value ? navbarHeight : '' };
  });
  const collapsed = computed(() => {
    return appStore.menuCollapse;
  });
  const paddingStyle = computed(() => {
    const paddingLeft =
      renderMenu.value && !hideMenu.value
        ? { paddingLeft: `${menuWidth.value + (isFloating.value ? 20 : 0)}px` }
        : {};
    const paddingTop = navbar.value ? { paddingTop: navbarHeight } : {};
    return { ...paddingLeft, ...paddingTop };
  });
  const setCollapsed = (val: boolean) => {
    if (!isInit.value) return; // for page initialization menu state problem
    appStore.updateSettings({ menuCollapse: val });
  };
  watch(
    () => userStore.role,
    (roleValue) => {
      if (roleValue && !permission.accessRouter(route))
        router.push({ name: 'notFound' });
    }
  );
  const drawerVisible = ref(false);
  const drawerCancel = () => {
    drawerVisible.value = false;
  };
  provide('toggleDrawerMenu', () => {
    drawerVisible.value = !drawerVisible.value;
  });
  onMounted(() => {
    isInit.value = true;
  });
</script>

<style scoped lang="less">
  @nav-size-height: 56px;
  @layout-max-width: 1100px;

  .layout {
    width: 100%;
    height: 100%;
  }

  .layout-navbar {
    position: fixed;
    top: 0;
    left: 0;
    z-index: 100;
    width: 100%;
    height: @nav-size-height;
  }

  .layout-sider {
    position: fixed;
    top: 0;
    left: 0;
    z-index: 99;
    height: 100%;
    background-color: transparent;
    box-shadow: none;
    border-width: 0;

    // 菜单底色跟随页面背景，侧栏不再是一块白色面板
    --color-menu-light-bg: transparent;
    transition: all 0.2s cubic-bezier(0.34, 0.69, 0.1, 1);

    > :deep(.arco-layout-sider-children) {
      overflow-y: hidden;
    }
  }

  .menu-wrapper {
    height: 100%;
    overflow-y: auto;
    overflow-x: hidden;
  }

  // 菜单外观「浮动」：侧栏变成四周留边的卡片
  &.menu-floating .layout-sider {
    left: 8px;
    background-color: var(--color-bg-2);
    border: 0.5px solid var(--color-border-2);
    border-radius: 12px;

    :deep(.arco-menu .arco-menu-inner) {
      padding: 8px 4px;
    }
  }

  .layout-content {
    height: 100vh;
    overflow: hidden;
    background: #f6f7fc;
    transition: padding 0.2s cubic-bezier(0.34, 0.69, 0.1, 1);

    // 内容区不再整体滚动，交给页面自己的 .container 滚动
    :deep(.arco-layout-content) {
      flex: 1;
      min-height: 0;
      padding: 0 8px 8px 8px;
      overflow: hidden;
    }
  }
</style>
