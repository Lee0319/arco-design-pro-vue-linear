<template>
  <div class="container">
    <a-card class="general-card" :title="$t('menu.list.table')">
      <a-row style="margin: 0 0 20px">
        <a-col
          ref="rowRef"
          :span="24"
          style="display: flex; align-items: center; gap: 12px"
        >
          <div ref="toolbarRef" class="query-toolbar">
            <a-input-search
              v-model="formModel.number"
              class="query-search"
              :placeholder="$t('searchTable.form.number.placeholder')"
              allow-clear
              @search="search"
              @clear="search"
            />
            <a-radio-group
              v-model="formModel.status"
              type="button"
              class="query-status"
              @change="search"
            >
              <a-radio value="">
                {{ $t('searchTable.form.selectDefault') }}
              </a-radio>
              <a-radio value="online">
                {{ $t('searchTable.form.status.online') }}
              </a-radio>
              <a-radio value="offline">
                {{ $t('searchTable.form.status.offline') }}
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
                <!-- 区间字段只有创建时间，直接绑到对应字段，避免联合类型推断问题 -->
                <a-range-picker
                  v-else
                  v-model="formModel.createdTime"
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
          <a-space class="query-actions-right">
            <a-upload action="/">
              <template #upload-button>
                <a-button>
                  {{ $t('searchTable.operation.import') }}
                </a-button>
              </template>
            </a-upload>
            <a-button type="primary" @click="openCreateModal">
              <template #icon>
                <icon-plus />
              </template>
              {{ $t('searchTable.operation.create') }}
            </a-button>
            <a-tooltip :content="$t('searchTable.actions.refresh')">
              <div class="action-icon" @click="search"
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
                  <div id="tableSetting">
                    <div
                      v-for="(item, index) in showColumns"
                      :key="item.dataIndex"
                      class="setting"
                    >
                      <div style="margin-right: 4px; cursor: move">
                        <icon-drag-arrow />
                      </div>
                      <div>
                        <a-checkbox
                          v-model="item.checked"
                          @change="
                            handleChange($event, item as TableColumnData, index)
                          "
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
                v-model="formModel.createdTime"
                allow-clear
                style="width: 100%"
                @change="search"
              />
            </div>
          </div>
        </a-col>
      </a-row>
      <a-table
        row-key="id"
        :loading="loading"
        :pagination="pagination"
        :columns="(cloneColumns as TableColumnData[])"
        :data="renderData"
        :bordered="false"
        :size="size"
        @page-change="onPageChange"
        @filter-change="onFilterChange"
        @sorter-change="onSorterChange"
      >
        <template #index="{ rowIndex }">
          {{ rowIndex + 1 + (pagination.current - 1) * pagination.pageSize }}
        </template>
        <template #contentType="{ record }">
          <a-space>
            <a-avatar
              v-if="record.contentType === 'img'"
              :size="16"
              shape="square"
            >
              <img
                alt="avatar"
                src="//p3-armor.byteimg.com/tos-cn-i-49unhts6dw/581b17753093199839f2e327e726b157.svg~tplv-49unhts6dw-image.image"
              />
            </a-avatar>
            <a-avatar
              v-else-if="record.contentType === 'horizontalVideo'"
              :size="16"
              shape="square"
            >
              <img
                alt="avatar"
                src="//p3-armor.byteimg.com/tos-cn-i-49unhts6dw/77721e365eb2ab786c889682cbc721c1.svg~tplv-49unhts6dw-image.image"
              />
            </a-avatar>
            <a-avatar v-else :size="16" shape="square">
              <img
                alt="avatar"
                src="//p3-armor.byteimg.com/tos-cn-i-49unhts6dw/ea8b09190046da0ea7e070d83c5d1731.svg~tplv-49unhts6dw-image.image"
              />
            </a-avatar>
            {{ $t(`searchTable.form.contentType.${record.contentType}`) }}
          </a-space>
        </template>
        <template #filterType="{ record }">
          {{ $t(`searchTable.form.filterType.${record.filterType}`) }}
        </template>
        <template #status="{ record }">
          <a-badge
            :status="record.status === 'online' ? 'success' : 'processing'"
            :text="$t(`searchTable.form.status.${record.status}`)"
          />
        </template>
        <template #operations="{ record }">
          <a-space :size="0">
            <a-button
              v-permission="['admin']"
              type="text"
              size="medium"
              @click="openEditModal(record)"
            >
              {{ $t('searchTable.columns.operations.edit') }}
            </a-button>
            <a-button v-permission="['admin']" type="text" size="medium">
              {{ $t('searchTable.columns.operations.detail') }}
            </a-button>
            <a-button
              v-permission="['admin']"
              type="text"
              size="medium"
              @click="handleDelete(record)"
            >
              {{ $t('searchTable.columns.operations.delete') }}
            </a-button>
          </a-space>
        </template>
      </a-table>
    </a-card>

    <a-modal
      v-model:visible="createVisible"
      :title="$t('searchTable.create.title')"
      :ok-loading="createLoading"
      :ok-text="$t('searchTable.create.confirm')"
      :cancel-text="$t('searchTable.create.cancel')"
      :width="520"
      @before-ok="handleCreateBeforeOk"
      @cancel="resetCreateForm"
    >
      <a-form
        ref="createFormRef"
        :model="createFormModel"
        :rules="createRules"
        auto-label-width
      >
        <a-form-item field="number" :label="$t('searchTable.form.number')">
          <a-input-number
            v-model="createFormModel.number"
            :placeholder="$t('searchTable.form.number.placeholder')"
            hide-button
            style="width: 100%"
          />
        </a-form-item>
        <a-form-item field="name" :label="$t('searchTable.form.name')">
          <a-input
            v-model="createFormModel.name"
            :placeholder="$t('searchTable.form.name.placeholder')"
            :max-length="30"
            allow-clear
          />
        </a-form-item>
        <a-form-item
          field="contentType"
          :label="$t('searchTable.form.contentType')"
        >
          <a-select
            v-model="createFormModel.contentType"
            :options="contentTypeOptions"
          />
        </a-form-item>
        <a-form-item
          field="filterType"
          :label="$t('searchTable.form.filterType')"
        >
          <a-select
            v-model="createFormModel.filterType"
            :options="filterTypeOptions"
          />
        </a-form-item>
        <a-form-item field="status" :label="$t('searchTable.form.status')">
          <a-select v-model="createFormModel.status" :options="statusOptions" />
        </a-form-item>
      </a-form>
    </a-modal>

    <a-modal
      v-model:visible="editVisible"
      :title="$t('searchTable.edit.title')"
      :ok-loading="editLoading"
      :ok-text="$t('searchTable.edit.confirm')"
      :cancel-text="$t('searchTable.create.cancel')"
      :width="520"
      @before-ok="handleEditBeforeOk"
      @cancel="resetEditForm"
    >
      <a-form
        ref="editFormRef"
        :model="editFormModel"
        :rules="createRules"
        auto-label-width
      >
        <a-form-item field="number" :label="$t('searchTable.form.number')">
          <a-input-number
            v-model="editFormModel.number"
            :placeholder="$t('searchTable.form.number.placeholder')"
            hide-button
            style="width: 100%"
          />
        </a-form-item>
        <a-form-item field="name" :label="$t('searchTable.form.name')">
          <a-input
            v-model="editFormModel.name"
            :placeholder="$t('searchTable.form.name.placeholder')"
            :max-length="30"
            allow-clear
          />
        </a-form-item>
        <a-form-item
          field="contentType"
          :label="$t('searchTable.form.contentType')"
        >
          <a-select
            v-model="editFormModel.contentType"
            :options="contentTypeOptions"
          />
        </a-form-item>
        <a-form-item
          field="filterType"
          :label="$t('searchTable.form.filterType')"
        >
          <a-select
            v-model="editFormModel.filterType"
            :options="filterTypeOptions"
          />
        </a-form-item>
        <a-form-item field="status" :label="$t('searchTable.form.status')">
          <a-select v-model="editFormModel.status" :options="statusOptions" />
        </a-form-item>
      </a-form>
    </a-modal>
  </div>
</template>

<script lang="ts" setup>
  import {
    computed,
    ref,
    reactive,
    watch,
    nextTick,
    onMounted,
    onBeforeUnmount,
  } from 'vue';
  import { useI18n } from 'vue-i18n';
  import { Message, Modal } from '@arco-design/web-vue';
  import useLoading from '@/hooks/loading';
  import { queryPolicyList, PolicyRecord, PolicyParams } from '@/api/list';
  import { Pagination } from '@/types/global';
  import type { FieldRule } from '@arco-design/web-vue/es/form/interface';
  import type { SelectOptionData } from '@arco-design/web-vue/es/select/interface';
  import type { TableColumnData } from '@arco-design/web-vue/es/table/interface';
  import cloneDeep from 'lodash/cloneDeep';
  import Sortable from 'sortablejs';

  type SizeProps = 'mini' | 'small' | 'medium' | 'large';
  type Column = TableColumnData & { checked?: true };

  const generateFormModel = () => {
    return {
      number: '',
      name: '',
      // 内容体裁支持多选：表头筛选与工具栏共用这一份状态
      contentType: [] as string[],
      filterType: '',
      createdTime: [] as string[],
      status: '',
    };
  };
  const { loading, setLoading } = useLoading(true);
  const { t } = useI18n();
  const renderData = ref<PolicyRecord[]>([]);
  const formModel = ref(generateFormModel());
  const cloneColumns = ref<Column[]>([]);
  const showColumns = ref<Column[]>([]);

  const size = ref<SizeProps>('medium');

  const basePagination: Pagination = {
    current: 1,
    pageSize: 20,
  };
  const pagination = reactive({
    ...basePagination,
  });
  const densityList = computed(() => [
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
  const contentTypeOptions = computed<SelectOptionData[]>(() => [
    {
      label: t('searchTable.form.contentType.img'),
      value: 'img',
    },
    {
      label: t('searchTable.form.contentType.horizontalVideo'),
      value: 'horizontalVideo',
    },
    {
      label: t('searchTable.form.contentType.verticalVideo'),
      value: 'verticalVideo',
    },
  ]);
  const filterTypeOptions = computed<SelectOptionData[]>(() => [
    {
      label: t('searchTable.form.filterType.artificial'),
      value: 'artificial',
    },
    {
      label: t('searchTable.form.filterType.rules'),
      value: 'rules',
    },
  ]);
  const statusOptions = computed<SelectOptionData[]>(() => [
    {
      label: t('searchTable.form.status.online'),
      value: 'online',
    },
    {
      label: t('searchTable.form.status.offline'),
      value: 'offline',
    },
  ]);

  // 表头筛选与工具栏筛选共用 formModel，真正的过滤、排序都交给服务端
  const toFilterValues = (value: string | string[]) => {
    if (Array.isArray(value)) return value;
    return value ? [value] : [];
  };
  const toFilterItems = (options: SelectOptionData[]) =>
    options.map((item) => ({
      text: String(item.label ?? ''),
      value: String(item.value ?? ''),
    }));
  const createdTimeFilterOptions = computed(() => [
    { text: t('listTable.createdTime.today'), value: 'today' },
    { text: t('listTable.createdTime.week'), value: 'week' },
    { text: t('listTable.createdTime.month'), value: 'month' },
    { text: t('listTable.createdTime.quarter'), value: 'quarter' },
  ]);
  // 创建时间表头当前选中的快捷区间
  const createdTimePreset = ref<string[]>([]);
  const CREATED_TIME_PRESET_DAYS: Record<string, number> = {
    today: 0,
    week: 6,
    month: 29,
    quarter: 89,
  };
  const formatDate = (date: Date) =>
    `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(
      2,
      '0'
    )}-${String(date.getDate()).padStart(2, '0')}`;
  // 快捷区间换算成 yyyy-MM-dd 区间，复用 mock 已有的日期区间筛选
  const getCreatedTimeRange = (preset: string) => {
    const end = new Date();
    const start = new Date();
    start.setDate(end.getDate() - (CREATED_TIME_PRESET_DAYS[preset] ?? 0));
    return [formatDate(start), formatDate(end)];
  };
  // 表头排序状态，交给服务端排序后再分页
  const sorter = reactive<{
    field: string;
    direction: '' | 'ascend' | 'descend';
  }>({ field: '', direction: '' });

  const columns = computed<TableColumnData[]>(() => [
    {
      title: t('searchTable.columns.index'),
      dataIndex: 'index',
      slotName: 'index',
    },
    {
      title: t('searchTable.columns.number'),
      dataIndex: 'number',
    },
    {
      title: t('searchTable.columns.name'),
      dataIndex: 'name',
    },
    {
      title: t('searchTable.columns.contentType'),
      dataIndex: 'contentType',
      slotName: 'contentType',
      filterable: {
        filters: toFilterItems(contentTypeOptions.value),
        // 恒返回 true：不在当前页做客户端过滤，条件随请求发给服务端
        filter: () => true,
        multiple: true,
        filteredValue: toFilterValues(formModel.value.contentType),
      },
    },
    {
      title: t('searchTable.columns.filterType'),
      dataIndex: 'filterType',
    },
    {
      title: t('searchTable.columns.count'),
      dataIndex: 'count',
    },
    {
      title: t('searchTable.columns.createdTime'),
      dataIndex: 'createdTime',
      sortable: {
        sortDirections: ['ascend', 'descend'],
        // true 表示服务端排序，组件不再对当前页数据重排
        sorter: true,
      },
      filterable: {
        filters: createdTimeFilterOptions.value,
        filter: () => true,
        filteredValue: createdTimePreset.value,
      },
    },
    {
      title: t('searchTable.columns.status'),
      dataIndex: 'status',
      slotName: 'status',
      filterable: {
        filters: toFilterItems(statusOptions.value),
        filter: () => true,
        filteredValue: toFilterValues(formModel.value.status),
      },
    },
    {
      title: t('searchTable.columns.operations'),
      dataIndex: 'operations',
      slotName: 'operations',
    },
  ]);
  const fetchData = async (
    params: PolicyParams = { current: 1, pageSize: 20 }
  ) => {
    setLoading(true);
    try {
      const { data } = await queryPolicyList(params);
      renderData.value = data.list;
      pagination.current = params.current;
      pagination.total = data.total;
    } catch (err) {
      // you can report use errorHandler or other
    } finally {
      setLoading(false);
    }
  };

  const buildSearchParams = (current: number) => {
    const params: Record<string, unknown> = {
      ...basePagination,
      current,
      ...formModel.value,
    };
    if (sorter.field && sorter.direction) {
      params.sortField = sorter.field;
      params.sortDirection = sorter.direction;
    }
    return params as unknown as PolicyParams;
  };

  const search = () => {
    fetchData(buildSearchParams(1));
  };
  const onPageChange = (current: number) => {
    // 翻页时保留当前查询与排序条件，否则会退回全量数据
    fetchData(buildSearchParams(current));
  };

  // 表头筛选：写回同一份 formModel 后重新查询，工具栏与表头状态始终一致
  const onFilterChange = (dataIndex: string, filteredValues: string[]) => {
    if (dataIndex === 'contentType') {
      formModel.value.contentType = filteredValues;
    } else if (dataIndex === 'status') {
      formModel.value.status = filteredValues[0] || '';
    } else if (dataIndex === 'createdTime') {
      createdTimePreset.value = filteredValues;
      formModel.value.createdTime = filteredValues.length
        ? getCreatedTimeRange(filteredValues[0])
        : [];
    }
    search();
  };

  const onSorterChange = (dataIndex: string, direction: string) => {
    sorter.field = direction ? dataIndex : '';
    sorter.direction = (direction || '') as '' | 'ascend' | 'descend';
    search();
  };

  // 清空工具栏里的时间区间时，表头快捷筛选同步清空
  watch(
    () => formModel.value.createdTime,
    (value) => {
      if (!value || value.length === 0) createdTimePreset.value = [];
    }
  );

  fetchData();

  // 高级筛选（漏斗按钮控制）：默认收起
  const filterExpanded = ref(false);

  // 除搜索框、状态外的高级筛选项；能放进一行就平铺，放不下的收进高级筛选
  const filterFields = computed<
    {
      key: 'contentType' | 'filterType' | 'createdTime';
      label: string;
      type: 'select' | 'range';
      options?: SelectOptionData[];
      multiple?: boolean;
    }[]
  >(() => [
    {
      key: 'contentType',
      label: t('searchTable.form.contentType'),
      type: 'select',
      options: contentTypeOptions.value,
      // 与表头筛选保持一致，支持多选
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
  });

  // 新建弹窗（纯前端演示：提交后本地插入表格数据，无真实后端接口）
  const createVisible = ref(false);
  const createLoading = ref(false);
  const createFormRef = ref();
  const generateCreateFormModel = () => ({
    number: undefined as number | undefined,
    name: '',
    contentType: 'img' as PolicyRecord['contentType'],
    filterType: 'artificial' as PolicyRecord['filterType'],
    status: 'online' as PolicyRecord['status'],
  });
  const createFormModel = ref(generateCreateFormModel());
  const createRules: Record<string, FieldRule[]> = {
    number: [
      { required: true, message: t('searchTable.form.number.placeholder') },
    ],
    name: [{ required: true, message: t('searchTable.form.name.placeholder') }],
  };

  const formatDateTime = (date: Date) => {
    const pad = (n: number) => `${n}`.padStart(2, '0');
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(
      date.getDate()
    )} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(
      date.getSeconds()
    )}`;
  };

  const resetCreateForm = () => {
    createFormModel.value = generateCreateFormModel();
    createFormRef.value?.resetFields();
  };

  const openCreateModal = () => {
    resetCreateForm();
    createVisible.value = true;
  };

  const handleCreateBeforeOk = async (done: (closed: boolean) => void) => {
    try {
      await createFormRef.value?.validate();
    } catch (err) {
      done(false);
      return;
    }
    createLoading.value = true;
    try {
      renderData.value.unshift({
        id: `${Date.now()}`,
        number: createFormModel.value.number as number,
        name: createFormModel.value.name,
        contentType: createFormModel.value.contentType,
        filterType: createFormModel.value.filterType,
        count: 0,
        status: createFormModel.value.status,
        createdTime: formatDateTime(new Date()),
      });
      pagination.total = (pagination.total ?? 0) + 1;
      Message.success(t('searchTable.create.success'));
      done(true);
    } finally {
      createLoading.value = false;
    }
  };

  // 编辑弹窗（纯前端演示：保存后原地更新当前页表格数据，无真实后端接口）
  const editVisible = ref(false);
  const editLoading = ref(false);
  const editFormRef = ref();
  const editingId = ref('');
  const editFormModel = ref(generateCreateFormModel());

  const openEditModal = (record: PolicyRecord) => {
    editingId.value = record.id;
    editFormModel.value = {
      number: record.number,
      name: record.name,
      contentType: record.contentType,
      filterType: record.filterType,
      status: record.status,
    };
    editVisible.value = true;
  };

  const resetEditForm = () => {
    editingId.value = '';
    editFormModel.value = generateCreateFormModel();
    editFormRef.value?.clearValidate();
  };

  const handleEditBeforeOk = async (done: (closed: boolean) => void) => {
    try {
      await editFormRef.value?.validate();
    } catch (err) {
      done(false);
      return;
    }
    editLoading.value = true;
    try {
      const target = renderData.value.find(
        (item) => item.id === editingId.value
      );
      if (target) {
        target.number = editFormModel.value.number as number;
        target.name = editFormModel.value.name;
        target.contentType = editFormModel.value.contentType;
        target.filterType = editFormModel.value.filterType;
        target.status = editFormModel.value.status;
      }
      Message.success(t('searchTable.edit.success'));
      done(true);
    } finally {
      editLoading.value = false;
    }
  };

  // 删除：二次确认后从当前页移除（纯前端演示）
  const handleDelete = (record: PolicyRecord) => {
    Modal.confirm({
      title: t('searchTable.delete.title'),
      content: t('searchTable.delete.content', { name: record.name }),
      okText: t('searchTable.delete.confirm'),
      cancelText: t('searchTable.create.cancel'),
      okButtonProps: { type: 'primary' },
      onOk: () => {
        const index = renderData.value.findIndex(
          (item) => item.id === record.id
        );
        if (index > -1) {
          renderData.value.splice(index, 1);
          if (pagination.total) {
            pagination.total -= 1;
          }
        }
        Message.success(t('searchTable.delete.success'));
      },
    });
  };

  // 去掉“查询”按钮后，筛选项一改动就自动查询
  watch(
    formModel,
    () => {
      search();
    },
    { deep: true }
  );

  const handleSelectDensity = (
    val: string | number | Record<string, any> | undefined,
    e: Event
  ) => {
    size.value = val as SizeProps;
  };

  const handleChange = (
    checked: boolean | (string | boolean | number)[],
    column: Column,
    index: number
  ) => {
    if (!checked) {
      cloneColumns.value = showColumns.value.filter(
        (item) => item.dataIndex !== column.dataIndex
      );
    } else {
      cloneColumns.value.splice(index, 0, column);
    }
  };

  const exchangeArray = <T extends Array<any>>(
    array: T,
    beforeIdx: number,
    newIdx: number,
    isDeep = false
  ): T => {
    const newArray = isDeep ? cloneDeep(array) : array;
    if (beforeIdx > -1 && newIdx > -1) {
      // 先替换后面的，然后拿到替换的结果替换前面的
      newArray.splice(
        beforeIdx,
        1,
        newArray.splice(newIdx, 1, newArray[beforeIdx]).pop()
      );
    }
    return newArray;
  };

  const popupVisibleChange = (val: boolean) => {
    if (val) {
      nextTick(() => {
        const el = document.getElementById('tableSetting') as HTMLElement;
        const sortable = new Sortable(el, {
          onEnd(e: any) {
            const { oldIndex, newIndex } = e;
            exchangeArray(cloneColumns.value, oldIndex, newIndex);
            exchangeArray(showColumns.value, oldIndex, newIndex);
          },
        });
      });
    }
  };

  watch(
    () => columns.value,
    (val) => {
      cloneColumns.value = cloneDeep(val);
      cloneColumns.value.forEach((item, index) => {
        item.checked = true;
      });
      showColumns.value = cloneDeep(cloneColumns.value);
    },
    { deep: true, immediate: true }
  );
</script>

<script lang="ts">
  export default {
    name: 'ListTable',
  };
</script>

<style scoped lang="less">
  :deep(.arco-table-th) {
    &:last-child {
      .arco-table-th-item-title {
        margin-left: 16px;
      }
    }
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

  // 查询表单：标签内嵌在控件框内
  // 所有颜色/圆角/间距均取自主题变量，不写死色值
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
