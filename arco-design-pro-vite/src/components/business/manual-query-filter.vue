<template>
  <!-- 手动查询：筛选项 + 查询/重置 + 与下方操作栏的分割线，条件与布局都封装在本组件内 -->
  <a-row>
    <a-col :flex="1" class="query-col">
      <a-form :model="formModel" class="query-form">
        <div ref="gridRef" class="query-grid">
          <div
            v-for="field in visibleFields"
            :key="field.key"
            class="query-field"
          >
            <span class="query-field__label">{{ field.label }}</span>
            <div class="query-field__control">
              <a-input
                v-if="field.type === 'input'"
                v-model="formModel[field.key]"
                allow-clear
                :placeholder="field.placeholder"
              />
              <a-select
                v-else-if="field.type === 'select'"
                v-model="formModel[field.key]"
                allow-clear
                :multiple="field.multiple"
                :options="field.options"
                :placeholder="$t('searchTable.form.selectDefault')"
              />
              <a-range-picker
                v-else
                v-model="formModel[field.key]"
                allow-clear
                style="width: 100%"
              />
            </div>
          </div>
          <div class="query-actions">
            <a-button
              v-if="canToggle"
              type="text"
              class="query-toggle"
              @click="expanded = !expanded"
            >
              <template #icon>
                <icon-double-up v-if="expanded" />
                <icon-double-down v-else />
              </template>
              {{
                expanded
                  ? $t('searchTable.form.collapse')
                  : $t('searchTable.form.expand')
              }}
            </a-button>
            <a-button type="secondary" @click="handleReset">
              {{ $t('searchTable.form.reset') }}
            </a-button>
            <a-button type="outline" @click="handleSearch">
              {{ $t('searchTable.form.search') }}
            </a-button>
          </div>
        </div>
      </a-form>
    </a-col>
  </a-row>
  <a-divider v-if="showDivider" class="query-divider" />
</template>

<script lang="ts" setup>
  import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
  import { useI18n } from 'vue-i18n';
  import usePolicyOptions from '@/hooks/use-policy-options';
  import type { QueryFilterField } from './types';

  const emit = defineEmits<{
    (e: 'search', values: Record<string, any>): void;
    (e: 'reset'): void;
  }>();

  const props = withDefaults(
    defineProps<{
      // 筛选项配置：不传时沿用集合列表的 10 项
      fields?: QueryFilterField[];
      // 收起时展示的行数（含操作按钮所在的最后一行）
      collapsedRows?: number;
      // 是否渲染与下方操作栏的分割线
      showDivider?: boolean;
    }>(),
    {
      fields: undefined,
      collapsedRows: 2,
      showDivider: true,
    }
  );

  const { t } = useI18n();
  const {
    contentTypeOptions,
    filterTypeOptions,
    statusOptions,
    sourceOptions,
    countRangeOptions,
  } = usePolicyOptions();

  // 查询条件配置：默认 10 项，页面可通过 fields 覆盖
  const defaultQueryFields = computed<QueryFilterField[]>(() => [
    {
      key: 'number',
      label: t('searchTable.form.number'),
      type: 'input',
      placeholder: t('searchTable.form.number.placeholder'),
    },
    {
      key: 'name',
      label: t('searchTable.form.name'),
      type: 'input',
      placeholder: t('searchTable.form.name.placeholder'),
    },
    {
      key: 'contentType',
      label: t('searchTable.form.contentType'),
      type: 'select',
      options: contentTypeOptions.value,
      // 内容体裁支持多选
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
    {
      key: 'status',
      label: t('searchTable.form.status'),
      type: 'select',
      options: statusOptions.value,
    },
    {
      key: 'countRange',
      label: t('searchTable.form.countRange'),
      type: 'select',
      options: countRangeOptions.value,
    },
    {
      key: 'owner',
      label: t('searchTable.form.owner'),
      type: 'input',
      placeholder: t('searchTable.form.owner.placeholder'),
    },
    {
      key: 'source',
      label: t('searchTable.form.source'),
      type: 'select',
      options: sourceOptions.value,
    },
    {
      key: 'updatedTime',
      label: t('searchTable.form.updatedTime'),
      type: 'range',
    },
  ]);

  const queryFields = computed<QueryFilterField[]>(
    () => props.fields ?? defaultQueryFields.value
  );

  // 条件对象按字段配置生成：区间字段给数组，多选给数组，其余给空串
  const createFormModel = (fields: QueryFilterField[]) =>
    fields.reduce<Record<string, any>>((acc, field) => {
      if (field.type === 'range' || field.multiple) {
        acc[field.key] = [] as (string | number | Date)[];
      } else {
        acc[field.key] = '';
      }
      return acc;
    }, {});
  const formModel = ref<Record<string, any>>(
    createFormModel(queryFields.value)
  );

  const gridRef = ref<HTMLElement>();
  // 网格当前列数（由 auto-fill 实际算出的轨道数决定）
  const gridColumns = ref(1);
  const expanded = ref(false);

  const measureColumns = () => {
    const el = gridRef.value;
    if (!el) return;
    const tracks = window
      .getComputedStyle(el)
      .gridTemplateColumns.split(' ')
      .filter(Boolean);
    gridColumns.value = Math.max(tracks.length, 1);
  };

  // 收起时展示 collapsedRows 行：操作按钮组占据最后一行最后一格，故少显示 1 个字段
  const collapsedCount = computed(() =>
    Math.max(gridColumns.value * props.collapsedRows - 1, 1)
  );
  const canToggle = computed(
    () => queryFields.value.length > collapsedCount.value
  );
  const visibleFields = computed(() =>
    expanded.value
      ? queryFields.value
      : queryFields.value.slice(0, collapsedCount.value)
  );

  let resizeObserver: ResizeObserver | null = null;
  onMounted(() => {
    measureColumns();
    if (gridRef.value && typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => measureColumns());
      resizeObserver.observe(gridRef.value);
    }
  });
  onBeforeUnmount(() => {
    resizeObserver?.disconnect();
    resizeObserver = null;
  });

  // 查询条件与分页由页面控制，组件只把当前条件抛出去
  const handleSearch = () => {
    emit('search', { ...formModel.value });
  };
  const handleReset = () => {
    formModel.value = createFormModel(queryFields.value);
    emit('reset');
  };
</script>

<style scoped lang="less">
  // 查询区与下方操作栏的分割线：上下间距各 20px
  .query-divider {
    margin: 20px 0;
  }

  // 操作按钮组：作为网格最后一项，紧跟在最后一个查询项之后横向排列
  .query-actions {
    display: flex;
    gap: 8px;
    align-items: center;
    justify-self: start;
    align-self: center;

    // 展开/收起：蓝色文字按钮
    .query-toggle.arco-btn-text {
      padding: 0 4px;
      color: rgb(var(--primary-6));

      // 图标不做右外边距，与文字紧贴
      :deep(.arco-btn-icon) {
        margin: 0;
      }

      &:hover {
        color: rgb(var(--primary-5));
        background-color: transparent;
      }
    }

    // 查询：边框按钮，边框与文字取主题主色
    :deep(.arco-btn-outline) {
      color: rgb(var(--primary-6));
      border-color: rgb(var(--primary-6));

      &:hover {
        color: rgb(var(--primary-5));
        border-color: rgb(var(--primary-5));
        background-color: transparent;
      }
    }
  }

  .query-col {
    // flex 子项默认 min-width: auto，会被网格内容撑开
    min-width: 0;
  }

  .query-form {
    width: 100%;
    min-width: 0;
  }

  .query-grid {
    display: grid;
    width: 100%;
    gap: 16px;
    justify-content: start;
    // 列宽 320px 起、可拉伸，每条轨道等宽保证跨行对齐
    grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
    // 6 列 × 最小 320px + 5 × 16px 间距 = 2000px，即列数上限
    max-width: calc(6 * 320px + 5 * 16px);
  }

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
