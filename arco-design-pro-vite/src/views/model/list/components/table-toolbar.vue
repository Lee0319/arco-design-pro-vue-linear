<template>
  <!-- 表格工具栏：左侧数据总量，右侧按钮区为插槽，不传时沿用默认按钮 -->
  <div class="table-toolbar">
    <span class="toolbar-total">
      {{ $t('searchTable.operation.total', { total }) }}
    </span>
    <a-space class="toolbar-actions">
      <slot name="actions">
        <a-upload action="/">
          <template #upload-button>
            <a-button>
              {{ $t('searchTable.operation.import') }}
            </a-button>
          </template>
        </a-upload>
        <a-button type="primary" @click="emit('create')">
          <template #icon>
            <icon-plus />
          </template>
          {{ $t('searchTable.operation.create') }}
        </a-button>
        <a-tooltip :content="$t('searchTable.actions.refresh')">
          <div class="action-icon" @click="emit('refresh')"
            ><icon-refresh size="18"
          /></div>
        </a-tooltip>
        <a-dropdown @select="handleSelectDensity">
          <a-tooltip :content="$t('searchTable.actions.density')">
            <div class="action-icon"><icon-line-height size="18" /></div>
          </a-tooltip>
          <template #content>
            <a-doption
              v-for="item in densityList"
              :key="item.value"
              :value="item.value"
              :class="{ active: item.value === size }"
            >
              <span>{{ item.name }}</span>
            </a-doption>
          </template>
        </a-dropdown>
        <a-tooltip :content="$t('searchTable.actions.columnSetting')">
          <a-popover
            trigger="click"
            position="bl"
            @popup-visible-change="popupVisibleChange"
          >
            <div class="action-icon"><icon-settings size="18" /></div>
            <template #content>
              <!-- 面板由弹层懒挂载，用 vnode 的 mounted 钩子初始化拖拽，避免 ref 尚未就绪 -->
              <div
                ref="settingRef"
                class="table-setting"
                @vue:mounted="initSortable"
              >
                <div
                  v-for="(item, index) in columns"
                  :key="item.dataIndex"
                  class="setting"
                >
                  <div style="margin-right: 4px; cursor: move">
                    <icon-drag-arrow />
                  </div>
                  <div>
                    <a-checkbox
                      :model-value="Boolean(item.checked)"
                      @change="handleToggleColumn(item, index, $event)"
                    >
                    </a-checkbox>
                  </div>
                  <div class="title">
                    {{ item.title === '#' ? '序列号' : item.title }}
                  </div>
                </div>
              </div>
            </template>
          </a-popover>
        </a-tooltip>
      </slot>
    </a-space>
  </div>
</template>

<script lang="ts" setup>
  import { computed, onBeforeUnmount, ref } from 'vue';
  import { useI18n } from 'vue-i18n';
  import type { TableColumnData } from '@arco-design/web-vue/es/table/interface';
  import Sortable from 'sortablejs';

  type SizeProps = 'mini' | 'small' | 'medium' | 'large';
  type Column = TableColumnData & { checked?: boolean | string | number };

  withDefaults(
    defineProps<{
      // 数据总量：由页面传入，渲染在工具栏左侧
      total?: number;
      // 表格密度：由页面持有，密度菜单只负责切换
      size?: SizeProps;
      // 列设置列表：由页面把当前列配置传进来
      columns?: Column[];
    }>(),
    {
      total: 0,
      size: 'medium',
      columns: () => [],
    }
  );

  const emit = defineEmits<{
    (e: 'refresh'): void;
    (e: 'create'): void;
    (e: 'update:size', value: SizeProps): void;
    // 列显示切换与拖拽排序仍由页面处理数据
    (
      e: 'toggleColumn',
      payload: { column: Column; index: number; checked: boolean }
    ): void;
    (e: 'sortColumn', payload: { oldIndex: number; newIndex: number }): void;
  }>();

  const { t } = useI18n();

  const densityList = computed(() => [
    { name: t('searchTable.size.mini'), value: 'mini' },
    { name: t('searchTable.size.small'), value: 'small' },
    { name: t('searchTable.size.medium'), value: 'medium' },
    { name: t('searchTable.size.large'), value: 'large' },
  ]);

  const handleSelectDensity = (
    value: string | number | Record<string, any> | undefined
  ) => {
    emit('update:size', value as SizeProps);
  };

  const handleToggleColumn = (column: Column, index: number, checked: any) => {
    const next = Array.isArray(checked) ? checked.length > 0 : Boolean(checked);
    column.checked = next;
    emit('toggleColumn', { column, index, checked: next });
  };

  // 列设置面板里的拖拽排序：只抛结果，数据仍由页面维护
  const settingRef = ref<HTMLElement>();
  let sortableInstance: Sortable | null = null;
  const initSortable = () => {
    // 弹层内容可能晚于 ref 就绪，退化为按类名兜底查找
    const el =
      settingRef.value ?? document.querySelector<HTMLElement>('.table-setting');
    if (!el) return;
    sortableInstance?.destroy();
    sortableInstance = new Sortable(el, {
      onEnd(e: any) {
        emit('sortColumn', {
          oldIndex: e.oldIndex,
          newIndex: e.newIndex,
        });
      },
    });
  };

  // 弹层内容懒挂载，逐帧重试直到面板就绪再挂拖拽
  const popupVisibleChange = (visible: boolean) => {
    if (!visible) return;
    let tries = 0;
    const tryInit = () => {
      if (document.querySelector('.table-setting')) {
        initSortable();
        return;
      }
      tries += 1;
      if (tries < 20) requestAnimationFrame(tryInit);
    };
    requestAnimationFrame(tryInit);
  };

  onBeforeUnmount(() => {
    sortableInstance?.destroy();
    sortableInstance = null;
  });
</script>

<style scoped lang="less">
  // 工具栏：左文案、右按钮组，与下方表格保持 20px 间距
  .table-toolbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 20px;
  }

  // 左侧数据总量文案
  .toolbar-total {
    color: var(--color-text-2);
    font-size: 16px;
    font-weight: 500;
  }

  // 图标已在 a-space 内，间距交给 space 的 gap，不再单独加左边距
  .action-icon {
    display: flex;
    align-items: center;
    cursor: pointer;
  }

  // 下拉菜单当前选中项：颜色与底色取自主题主色阶，不写死色值
  .active {
    color: rgb(var(--primary-6));
    background-color: rgb(var(--primary-1));
  }

  .setting {
    display: flex;
    align-items: center;
    width: 200px;

    .title {
      margin-left: 12px;
      cursor: pointer;
    }
  }
</style>
