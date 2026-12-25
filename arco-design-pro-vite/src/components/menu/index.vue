<script lang="tsx">
  import { defineComponent, ref, h, compile, computed, watch } from 'vue';
  import { useI18n } from 'vue-i18n';
  import { useRoute, useRouter, RouteRecordRaw } from 'vue-router';
  import type { RouteMeta } from 'vue-router';
  import { useAppStore } from '@/store';
  import { openWindow, regexUrl } from '@/utils';
  import useSubsystem from '@/hooks/subsystem';
  import useMenuTree from './use-menu-tree';

  export default defineComponent({
    props: {
      // 显式指定方向；不传时跟随「顶部菜单」开关
      mode: { type: String, default: '' },
    },
    emit: ['collapse'],
    setup(props) {
      const { t } = useI18n();
      const appStore = useAppStore();
      const router = useRouter();
      const route = useRoute();
      const { menuTree } = useMenuTree();
      const collapsed = computed({
        get() {
          if (appStore.device === 'desktop') return appStore.menuCollapse;
          return false;
        },
        set(value: boolean) {
          appStore.updateSettings({ menuCollapse: value });
        },
      });

      const isHorizontal = computed(
        () => props.mode === 'horizontal' || (!props.mode && appStore.topMenu)
      );
      const openKeys = ref<string[]>([]);
      const selectedKey = ref<string[]>([]);

      const goto = (item: RouteRecordRaw) => {
        // Open external link
        if (regexUrl.test(item.path)) {
          openWindow(item.path);
          selectedKey.value = [item.name as string];
          return;
        }
        // Eliminate external link side effects
        const { hideInMenu, activeMenu } = item.meta as RouteMeta;
        if (route.name === item.name && !hideInMenu && !activeMenu) {
          selectedKey.value = [item.name as string];
          return;
        }
        // Trigger router change
        // hideChildrenInMenu 的单页菜单项挂在父路由上，按 name 跳转不会带上
        // path 为 '' 的子路由，会导致内容区渲染空白，这里改为按 path 跳转
        if (item.meta?.hideChildrenInMenu) {
          router.push(item.path);
          return;
        }
        router.push({
          name: item.name,
        });
      };
      const findMenuOpenKeys = (target: string) => {
        const result: string[] = [];
        let isFind = false;
        const backtrack = (item: RouteRecordRaw, keys: string[]) => {
          if (item.name === target) {
            isFind = true;
            result.push(...keys);
            return;
          }
          if (item.children?.length) {
            item.children.forEach((el) => {
              backtrack(el, [...keys, el.name as string]);
            });
          }
        };
        menuTree.value.forEach((el: RouteRecordRaw) => {
          if (isFind) return; // Performance optimization
          backtrack(el, [el.name as string]);
        });
        return result;
      };
      const syncMenuState = () => {
        const { requiresAuth, activeMenu, hideInMenu } = route.meta;
        if (requiresAuth && (!hideInMenu || activeMenu)) {
          const menuOpenKeys = findMenuOpenKeys(
            (activeMenu || route.name) as string
          );

          const keySet = new Set([...menuOpenKeys, ...openKeys.value]);
          openKeys.value = [...keySet];

          selectedKey.value = [
            activeMenu || menuOpenKeys[menuOpenKeys.length - 1],
          ];
        }
      };
      // 直接跟随 route 同步选中态：路由守卫里广播的事件发生在 beforeEach，
      // 此时 menuTree 还是切换前子系统的树，跨子系统跳转会找不到目标菜单项
      watch(() => route.fullPath, syncMenuState, { immediate: true });
      const setCollapse = (val: boolean) => {
        if (appStore.device === 'desktop')
          appStore.updateSettings({ menuCollapse: val });
      };

      const { subsystems, currentSubsystem, switchSubsystem } = useSubsystem();

      // 顶部菜单展示子系统而非页面菜单：点击即切换子系统（跳其首页），
      // 页面菜单始终由左侧栏/移动端抽屉的纵向菜单承担
      const renderSubsystemItems = () =>
        subsystems.value.map((item) => (
          <a-menu-item key={item.id} onClick={() => switchSubsystem(item.id)}>
            {t(item.locale)}
          </a-menu-item>
        ));

      const renderSubMenu = () => {
        function travel(_route: RouteRecordRaw[], nodes = []) {
          if (_route) {
            _route.forEach((element) => {
              // This is demo, modify nodes as needed
              // 顶部菜单模式不显示图标
              const icon =
                !isHorizontal.value && element?.meta?.icon
                  ? () => h(compile(`<${element?.meta?.icon}/>`))
                  : null;
              const node =
                element?.children && element?.children.length !== 0 ? (
                  <a-sub-menu
                    key={element?.name}
                    v-slots={{
                      icon,
                      title: () => h(compile(t(element?.meta?.locale || ''))),
                    }}
                  >
                    {travel(element?.children)}
                  </a-sub-menu>
                ) : (
                  <a-menu-item
                    key={element?.name}
                    v-slots={{ icon }}
                    onClick={() => goto(element)}
                  >
                    {t(element?.meta?.locale || '')}
                  </a-menu-item>
                );
              nodes.push(node as never);
            });
          }
          return nodes;
        }
        return travel(menuTree.value);
      };

      return () => (
        <a-menu
          mode={isHorizontal.value ? 'horizontal' : 'vertical'}
          v-model:collapsed={collapsed.value}
          v-model:open-keys={openKeys.value}
          show-collapse-button={appStore.device !== 'mobile'}
          auto-open={false}
          selected-keys={
            isHorizontal.value ? [currentSubsystem.value.id] : selectedKey.value
          }
          auto-open-selected={true}
          level-indent={34}
          style="height: 100%;width:100%;"
          onCollapse={setCollapse}
        >
          {isHorizontal.value ? renderSubsystemItems() : renderSubMenu()}
        </a-menu>
      );
    },
  });
</script>

<style lang="less" scoped>
  :deep(.arco-menu-inner) {
    .arco-menu-inline-header {
      display: flex;
      align-items: center;
    }
    .arco-icon {
      &:not(.arco-icon-down) {
        font-size: 18px;
      }
    }
  }

  // 二级菜单去掉缩进占位，统一与一级菜单左对齐
  :deep(.arco-menu-inline) {
    .arco-menu-indent-list {
      display: none;
    }
  }
</style>
