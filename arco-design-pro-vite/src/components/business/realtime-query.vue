<template>
  <!-- 实时查询：筛选条件 + 右侧操作区（操作区为插槽，默认渲染现有的批量导入/新建/刷新/密度/列设置） -->
  <a-row style="margin: 0 0 20px">
    <a-col ref="rowRef" :span="24" class="query-bar">
      <div ref="toolbarRef" class="query-toolbar">
        <a-input-search
          v-model="formModel[searchKey]"
          class="query-search"
          :placeholder="searchPlaceholder || defaultSearchPlaceholder"
          allow-clear
          @search="search"
          @clear="search"
        />
        <a-radio-group
          v-if="showTabs"
          v-model="formModel[tabKey]"
          type="button"
          class="query-status"
          @change="handleTabChange"
        >
          <a-radio
            v-for="opt in resolvedTabOptions"
            :key="opt.value"
            :value="opt.value"
          >
            {{ opt.label }}
          </a-radio>
        </a-radio-group>
        <!-- 一行放得下的筛选项直接平铺，放不下的收进高级筛选 -->
        <div
          v-for="field in inlineFilterFields"
          :key="field.key"
          class="query-field query-field--inline"
        >
          <span class="query-field__label">{{ field.label }}</span>
          <div class="query-field__control">
            <a-select
              v-if="field.type === 'select'"
              v-model="formModel[field.key]"
              allow-clear
              :multiple="field.multiple"
              :options="field.options"
              :placeholder="$t('searchTable.form.selectDefault')"
              @change="search"
            />
            <a-range-picker
              v-else
              v-model="formModel[field.key]"
              allow-clear
              style="width: 100%"
              @change="search"
            />
          </div>
        </div>
        <a-button
          v-if="hasAdvancedFields"
          type="secondary"
          class="query-filter-btn"
          :class="{ 'query-filter-btn--active': filterExpanded }"
          @click="filterExpanded = !filterExpanded"
        >
          <template #icon>
            <icon-filter />
          </template>
        </a-button>
      </div>
      <a-space v-if="showActions || $slots.actions" class="query-actions-right">
        <!-- 操作区插槽：不传时沿用默认按钮，传入则整体替换 -->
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
    </a-col>
    <a-col
      v-if="hasAdvancedFields && filterExpanded"
      :span="24"
      class="query-extra-col"
    >
      <div
        v-for="field in advancedFilterFields"
        :key="field.key"
        class="query-field"
      >
        <span class="query-field__label">{{ field.label }}</span>
        <div class="query-field__control">
          <a-select
            v-if="field.type === 'select'"
            v-model="formModel[field.key]"
            allow-clear
            :multiple="field.multiple"
            :options="field.options"
            :placeholder="$t('searchTable.form.selectDefault')"
            @change="search"
          />
          <a-range-picker
            v-else
            v-model="formModel[field.key]"
            allow-clear
            style="width: 100%"
            @change="search"
          />
        </div>
      </div>
    </a-col>
  </a-row>
</template>

<script lang="ts" setup>
  import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue';
  import { useI18n } from 'vue-i18n';
  import type { TableColumnData } from '@arco-design/web-vue/es/table/interface';
  import Sortable from 'sortablejs';
  import usePolicyOptions from '@/hooks/use-policy-options';
  import type { QueryFilterField, QueryTabOption } from './types';

  type SizeProps = 'mini' | 'small' | 'medium' | 'large';
  type Column = TableColumnData & { checked?: boolean | string | number };

  const props = withDefaults(
    defineProps<{
      // 表格密度：由页面持有，密度菜单只负责切换
      size?: SizeProps;
      // 列设置列表：由页面把当前列配置传进来
      columns?: Column[];
      // 搜索框：绑定的字段名与占位文案
      searchKey?: string;
      searchPlaceholder?: string;
      // 状态切换组：绑定的字段名、初始值、选项
      tabKey?: string;
      tab?: string;
      tabOptions?: QueryTabOption[];
      // 高级筛选项；传空数组即不渲染筛选区
      filters?: QueryFilterField[];
      // 状态切换组：不需要时传 false 隐藏
      showTabs?: boolean;
      // 右侧默认操作按钮：不需要时传 false，改为只渲染 actions 插槽
      showActions?: boolean;
    }>(),
    {
      size: 'medium',
      columns: () => [],
      searchKey: 'number',
      searchPlaceholder: '',
      tabKey: 'status',
      tab: '',
      tabOptions: () => [],
      filters: undefined,
      showTabs: true,
      showActions: true,
    }
  );

  const emit = defineEmits<{
    // 条件变化 / 点搜索：把完整条件抛给页面
    (e: 'search', values: Record<string, any>): void;
    // 状态切换组当前值：页面可据此切换内容分区
    (e: 'update:tab', value: string): void;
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
  const { contentTypeOptions, filterTypeOptions } = usePolicyOptions();

  // 搜索框默认占位：集合编号
  const defaultSearchPlaceholder = t('searchTable.form.number.placeholder');

  // 未传 tabOptions 时的默认切换组：全部 / 已上线 / 已下线
  const resolvedTabOptions = computed<QueryTabOption[]>(() =>
    props.tabOptions.length
      ? props.tabOptions
      : [
          { label: t('searchTable.form.selectDefault'), value: '' },
          { label: t('searchTable.form.status.online'), value: 'online' },
          { label: t('searchTable.form.status.offline'), value: 'offline' },
        ]
  );

  const generateFormModel = () => ({
    number: '',
    name: '',
    // 内容体裁支持多选
    contentType: [] as string[],
    filterType: '',
    createdTime: [] as (string | number | Date)[],
    status: '',
    // 搜索框与切换组绑定的字段由 props 决定（默认 number / status）
    [props.searchKey]: '',
    [props.tabKey]: props.tab,
  });
  const formModel = ref<Record<string, any>>(generateFormModel());

  const densityList = computed<{ name: string; value: SizeProps }[]>(() => [
    {
      name: t('searchTable.size.mini'),
      value: 'mini',
    },
    {
      name: t('searchTable.size.small'),
      value: 'small',
    },
    {
      name: t('searchTable.size.medium'),
      value: 'medium',
    },
    {
      name: t('searchTable.size.large'),
      value: 'large',
    },
  ]);

  // 高级筛选（漏斗按钮控制）：默认收起
  const filterExpanded = ref(false);

  // 除搜索框、切换组外的高级筛选项；能放进一行就平铺，放不下的收进高级筛选
  const defaultFilterFields = computed<QueryFilterField[]>(() => [
    {
      key: 'contentType',
      label: t('searchTable.form.contentType'),
      type: 'select',
      options: contentTypeOptions.value,
      multiple: true,
    },
    {
      key: 'filterType',
      label: t('searchTable.form.filterType'),
      type: 'select',
      options: filterTypeOptions.value,
    },
    {
      key: 'createdTime',
      label: t('searchTable.form.createdTime'),
      type: 'range',
    },
  ]);

  // 页面传了 filters 就按传入渲染（传空数组即不显示筛选区）
  const filterFields = computed<QueryFilterField[]>(
    () => props.filters ?? defaultFilterFields.value
  );

  const toolbarRef = ref<HTMLElement>();
  const rowRef = ref<any>();
  // 一行里平铺的筛选项数量，由实际可用宽度算出
  const inlineCount = ref(0);
  const inlineFilterFields = computed(() =>
    filterFields.value.slice(0, inlineCount.value)
  );
  const advancedFilterFields = computed(() =>
    filterFields.value.slice(inlineCount.value)
  );
  const hasAdvancedFields = computed(
    () => advancedFilterFields.value.length > 0
  );

  // 与样式里的 .query-field--inline / .query-search 宽度保持一致
  const FIELD_WIDTH = 316;
  const ROW_GAP = 12;
  const FUNNEL_WIDTH = 32;
  const SEARCH_WIDTH = 316;

  const measureInlineFilters = () => {
    const rowEl: HTMLElement | undefined = rowRef.value?.$el ?? rowRef.value;
    const el = toolbarRef.value;
    if (!rowEl || !el) return;
    const total = rowEl.clientWidth;
    const statusWidth =
      el.querySelector('.query-status')?.getBoundingClientRect().width ?? 0;
    const actionsWidth =
      rowEl.querySelector('.query-actions-right')?.getBoundingClientRect()
        .width ?? 0;
    // 搜索框 + 状态 + 漏斗 + 右侧操作区 + 基础间隔
    let used =
      SEARCH_WIDTH + statusWidth + FUNNEL_WIDTH + actionsWidth + ROW_GAP * 3;
    let count = 0;
    filterFields.value.forEach(() => {
      if (used + FIELD_WIDTH + ROW_GAP <= total) {
        used += FIELD_WIDTH + ROW_GAP;
        count += 1;
      }
    });
    if (count !== inlineCount.value) {
      inlineCount.value = count;
      // 平铺数量变化会改变行内元素宽度，再校一次避免误判
      nextTick(() => {
        const nextRow: HTMLElement | undefined =
          rowRef.value?.$el ?? rowRef.value;
        const next = toolbarRef.value;
        if (!next || !nextRow) return;
        const nextTotal = nextRow.clientWidth;
        const nextStatus =
          next.querySelector('.query-status')?.getBoundingClientRect().width ??
          0;
        const nextActions =
          nextRow.querySelector('.query-actions-right')?.getBoundingClientRect()
            .width ?? 0;
        let rest =
          SEARCH_WIDTH + nextStatus + FUNNEL_WIDTH + nextActions + ROW_GAP * 3;
        let recount = 0;
        filterFields.value.forEach(() => {
          if (rest + FIELD_WIDTH + ROW_GAP <= nextTotal) {
            rest += FIELD_WIDTH + ROW_GAP;
            recount += 1;
          }
        });
        if (recount !== inlineCount.value) inlineCount.value = recount;
        if (!hasAdvancedFields.value) filterExpanded.value = false;
      });
    } else if (!hasAdvancedFields.value) {
      filterExpanded.value = false;
    }
  };

  let sortableInstance: Sortable | null = null;
  let toolbarObserver: ResizeObserver | null = null;
  onMounted(() => {
    measureInlineFilters();
    const rowEl: HTMLElement | undefined = rowRef.value?.$el ?? rowRef.value;
    if (rowEl && typeof ResizeObserver !== 'undefined') {
      toolbarObserver = new ResizeObserver(() => measureInlineFilters());
      toolbarObserver.observe(rowEl);
    }
  });
  onBeforeUnmount(() => {
    toolbarObserver?.disconnect();
    toolbarObserver = null;
    sortableInstance?.destroy();
    sortableInstance = null;
  });

  // 没有「查询」按钮，条件一改动就抛出去让页面重新请求
  const search = () => {
    emit('search', { ...formModel.value });
  };

  // 切换组：把当前值抛给页面（卡片列表用它切换内容分区）
  const handleTabChange = (value: string | number | boolean) => {
    emit('update:tab', String(value));
    search();
  };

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
</script>

<style scoped lang="less">
  // 查询行：左侧筛选 + 右侧操作区
  .query-bar {
    display: flex;
    align-items: center;
    gap: 12px;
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

  // 查询工具栏：搜索框 + 状态单选组 + 一行放得下的筛选项 + 漏斗
  .query-toolbar {
    display: flex;
    align-items: center;
    gap: 12px;
    flex: 0 0 auto;
    // 容纳动态平铺的筛选项时不出行内折行
    flex-wrap: nowrap;
  }

  // 右侧操作区固定 316px，与筛选项等宽，按钮组整体靠右对齐
  .query-actions-right {
    flex: 0 0 316px;
    width: 316px;
    // 占满左侧剩余空间，把操作区推到行尾
    margin-left: auto;
    justify-content: flex-end;
  }

  // 平铺在工具栏里的筛选项：与高级筛选行同宽，能塞进一行就平铺
  .query-field--inline {
    flex: 0 0 316px;
    width: 316px;
  }

  // 展开后的第二行筛选条件：三个组件固定 316px 等宽排列
  .query-extra-col {
    display: flex;
    // 容器变窄时按行折行，行内间距沿用 gap
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 16px;

    .query-field {
      flex: 0 0 316px;
      width: 316px;
      max-width: none;
    }
  }

  // 漏斗按钮展开态：边框与图标取主题主色
  .query-filter-btn--active {
    color: rgb(var(--primary-6));
    border-color: rgb(var(--primary-6));
  }

  .query-search {
    flex: 0 0 316px;
    width: 316px;
  }

  // 查询条件：标签内嵌在控件框内，颜色/圆角/间距均取自主题变量
  .query-field {
    display: flex;
    align-items: stretch;
    // 统一高度：外层 32px（含上下 1px 边框），内部控件 30px
    box-sizing: border-box;
    height: 32px;
    min-width: 0;
    // 列很宽时（例如只剩一列）不铺满，保持可读宽度
    max-width: 480px;
    overflow: hidden;
    background-color: var(--color-bg-2);
    border: 1px solid var(--color-border-3);
    border-radius: var(--border-radius-small);
    // 交互态与主题包 input token 对齐：
    // 默认 --color-border-3 / hover 与 focus 取 primary-6 / focus 带 2px primary-1 光圈
    transition: border-color 0.1s linear, box-shadow 0.1s linear;

    &:hover {
      border-color: rgb(var(--primary-6));
    }

    &:focus-within {
      border-color: rgb(var(--primary-6));
      box-shadow: 0 0 0 2px rgb(var(--primary-1));
    }

    &__label {
      position: relative;
      display: flex;
      flex: 0 0 auto;
      align-items: center;
      padding: 0 12px;
      color: var(--color-text-1);
      white-space: nowrap;
      // 与右侧控件区同底色，仅用分隔线区分
      background-color: transparent;

      // 分隔线上下各留 8px，不顶到边框
      &::after {
        position: absolute;
        top: 8px;
        right: 0;
        bottom: 8px;
        width: 1px;
        background-color: var(--color-border-3);
        content: '';
      }
    }

    &__control {
      display: flex;
      flex: 1 1 auto;
      align-items: center;
      min-width: 0;

      // 内部控件只去掉自身边框与底色，交给外层容器统一呈现；
      // 文字、图标、禁用态等颜色仍由主题变量控制
      :deep(.arco-input-wrapper),
      :deep(.arco-select-view),
      :deep(.arco-picker) {
        height: 30px;
        min-width: 0;
        background-color: transparent;
        border: none;
        border-radius: 0;
        box-shadow: none;
      }

      :deep(.arco-input-wrapper:hover),
      :deep(.arco-select-view:hover),
      :deep(.arco-picker:hover),
      :deep(.arco-input-wrapper.arco-input-focus),
      :deep(.arco-select-view-focus),
      :deep(.arco-picker-focused) {
        background-color: transparent;
        border: none;
        box-shadow: none;
      }
    }
  }
</style>
