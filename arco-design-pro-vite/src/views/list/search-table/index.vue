<template>
  <div class="container">
    <a-card class="general-card" :title="$t('menu.list.searchTable')">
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
                <a-button type="secondary" @click="reset">
                  {{ $t('searchTable.form.reset') }}
                </a-button>
                <a-button type="outline" @click="search">
                  {{ $t('searchTable.form.search') }}
                </a-button>
              </div>
            </div>
          </a-form>
        </a-col>
      </a-row>
      <a-divider class="query-divider" />
      <a-row style="margin-bottom: 20px">
        <a-col
          :span="24"
          style="
            display: flex;
            align-items: center;
            justify-content: space-between;
          "
        >
          <span class="action-total">
            {{ $t('searchTable.operation.total', { total: pagination.total }) }}
          </span>
          <a-space>
            <a-upload action="/">
              <template #upload-button>
                <a-button>
                  {{ $t('searchTable.operation.import') }}
                </a-button>
              </template>
            </a-upload>
            <a-button type="primary" @click="openCreateDrawer">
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
              @click="openEditDrawer(record)"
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

    <a-drawer
      v-model:visible="createVisible"
      :title="$t('searchTable.create.title')"
      :width="420"
      unmount-on-close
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
      <template #footer>
        <a-space>
          <a-button @click="createVisible = false">
            {{ $t('searchTable.create.cancel') }}
          </a-button>
          <a-button
            type="primary"
            :loading="createLoading"
            @click="handleCreateConfirm"
          >
            {{ $t('searchTable.create.confirm') }}
          </a-button>
        </a-space>
      </template>
    </a-drawer>

    <a-drawer
      v-model:visible="editVisible"
      :title="$t('searchTable.edit.title')"
      :width="420"
      unmount-on-close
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
      <template #footer>
        <a-space>
          <a-button @click="editVisible = false">
            {{ $t('searchTable.create.cancel') }}
          </a-button>
          <a-button
            type="primary"
            :loading="editLoading"
            @click="handleEditConfirm"
          >
            {{ $t('searchTable.edit.confirm') }}
          </a-button>
        </a-space>
      </template>
    </a-drawer>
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
      contentType: '',
      filterType: '',
      createdTime: [],
      status: '',
      countRange: '',
      owner: '',
      source: '',
      updatedTime: [],
    };
  };
  const { loading, setLoading } = useLoading(true);
  const { t } = useI18n();
  const renderData = ref<PolicyRecord[]>([]);
  const formModel = ref<Record<string, any>>(generateFormModel());
  const cloneColumns = ref<Column[]>([]);
  const showColumns = ref<Column[]>([]);

  const size = ref<SizeProps>('medium');

  const basePagination: Pagination = {
    current: 1,
    pageSize: 20,
  };
  const pagination = reactive({
    ...basePagination,
    // 数据总量：首屏未返回前先占位 0，避免文案缺数字
    total: 0,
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
    },
    {
      title: t('searchTable.columns.status'),
      dataIndex: 'status',
      slotName: 'status',
    },
    {
      title: t('searchTable.columns.operations'),
      dataIndex: 'operations',
      slotName: 'operations',
    },
  ]);
  const sourceOptions = computed<SelectOptionData[]>(() => [
    {
      label: t('searchTable.form.source.internal'),
      value: 'internal',
    },
    {
      label: t('searchTable.form.source.external'),
      value: 'external',
    },
    {
      label: t('searchTable.form.source.partner'),
      value: 'partner',
    },
  ]);

  const countRangeOptions = computed<SelectOptionData[]>(() => [
    {
      label: t('searchTable.form.countRange.small'),
      value: 'small',
    },
    {
      label: t('searchTable.form.countRange.medium'),
      value: 'medium',
    },
    {
      label: t('searchTable.form.countRange.large'),
      value: 'large',
    },
  ]);

  // 查询条件配置：10 项，按配置渲染，便于控制「默认 2 行 / 展开全部」
  const queryFields = computed<
    {
      key: string;
      label: string;
      type: 'input' | 'select' | 'range';
      placeholder?: string;
      options?: SelectOptionData[];
    }[]
  >(() => [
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

  // 默认展示 2 行：操作按钮组占据第 2 行最后一格，故收起时少显示 1 个字段
  const collapsedCount = computed(() => Math.max(gridColumns.value * 2 - 1, 1));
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

  const search = () => {
    fetchData({
      ...basePagination,
      ...formModel.value,
    } as unknown as PolicyParams);
  };
  const onPageChange = (current: number) => {
    // 翻页时保留当前查询条件，否则会退回全量数据
    fetchData({
      ...basePagination,
      current,
      ...formModel.value,
    } as unknown as PolicyParams);
  };

  fetchData();
  const reset = () => {
    formModel.value = generateFormModel();
    // 重置后立即按空条件重新查询，避免表格仍停留在上一次结果
    fetchData({ ...basePagination });
  };

  // 新建抽屉（纯前端演示：提交后本地插入表格数据，无真实后端接口）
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

  const openCreateDrawer = () => {
    createFormModel.value = generateCreateFormModel();
    createVisible.value = true;
  };

  const handleCreateConfirm = async () => {
    try {
      await createFormRef.value?.validate();
    } catch (err) {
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
      createVisible.value = false;
    } finally {
      createLoading.value = false;
    }
  };

  // 编辑抽屉（纯前端演示：保存后原地更新当前页表格数据，无真实后端接口）
  const editVisible = ref(false);
  const editLoading = ref(false);
  const editFormRef = ref();
  const editingId = ref('');
  const editFormModel = ref(generateCreateFormModel());

  const openEditDrawer = (record: PolicyRecord) => {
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

  const handleEditConfirm = async () => {
    try {
      await editFormRef.value?.validate();
    } catch (err) {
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
      editVisible.value = false;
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
    name: 'SearchTable',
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
  // 操作行左侧的数据总量文案
  .action-total {
    color: var(--color-text-2);
    font-size: 16px;
    font-weight: 500;
  }

  .action-icon {
    display: flex;
    align-items: center;
    cursor: pointer;
  }
  .active {
    color: #0960bd;
    background-color: #e3f4fc;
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
