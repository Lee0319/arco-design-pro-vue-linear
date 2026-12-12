<template>
  <div class="container">
    <a-card class="general-card">
      <page-header :title="$t('menu.list.table')" :show-back="false" />
      <!-- 实时查询：筛选条件与右侧操作区由业务组件承担，操作区可通过 #actions 插槽自定义 -->
      <realtime-query
        v-model:size="size"
        :columns="showColumns"
        @search="handleQuery"
        @refresh="search"
        @create="openCreateModal"
        @toggle-column="handleChange"
        @sort-column="handleColumnSort"
      />
      <a-table
        row-key="id"
        :loading="loading"
        :pagination="pagination"
        :columns="(cloneColumns as TableColumnData[])"
        :data="renderData"
        :bordered="false"
        :size="size"
        :scroll="{ x: 980 }"
        @page-change="onPageChange"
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
          <a-space class="cell-ops" :size="0">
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
  import { computed, ref, reactive, watch } from 'vue';
  import { useI18n } from 'vue-i18n';
  import { Message, Modal } from '@arco-design/web-vue';
  import useLoading from '@/hooks/loading';
  import { queryPolicyList, PolicyRecord, PolicyParams } from '@/api/list';
  import { Pagination } from '@/types/global';
  import type { FieldRule } from '@arco-design/web-vue/es/form/interface';
  import type { TableColumnData } from '@arco-design/web-vue/es/table/interface';
  import cloneDeep from 'lodash/cloneDeep';
  import PageHeader from '@/components/business/page-header.vue';
  import RealtimeQuery from '@/components/business/realtime-query.vue';
  import usePolicyOptions from '@/hooks/use-policy-options';

  type SizeProps = 'mini' | 'small' | 'medium' | 'large';
  type Column = TableColumnData & { checked?: boolean | string | number };

  const { loading, setLoading } = useLoading(true);
  const { t } = useI18n();
  const renderData = ref<PolicyRecord[]>([]);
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
  const { contentTypeOptions, filterTypeOptions, statusOptions } =
    usePolicyOptions();

  // 表头排序状态，交给服务端排序后再分页
  const sorter = reactive<{
    field: string;
    direction: '' | 'ascend' | 'descend';
  }>({ field: '', direction: '' });

  const columns = computed<TableColumnData[]>(() => [
    {
      title: t('searchTable.columns.index'),
      dataIndex: 'index',
      width: 46,
      slotName: 'index',
    },
    {
      title: t('searchTable.columns.number'),
      dataIndex: 'number',
      width: 90,
    },
    {
      title: t('searchTable.columns.name'),
      dataIndex: 'name',
      width: 112,
    },
    {
      title: t('searchTable.columns.contentType'),
      dataIndex: 'contentType',
      width: 132,
      slotName: 'contentType',
    },
    {
      title: t('searchTable.columns.filterType'),
      dataIndex: 'filterType',
      width: 90,
    },
    {
      title: t('searchTable.columns.count'),
      dataIndex: 'count',
      width: 74,
    },
    {
      title: t('searchTable.columns.createdTime'),
      dataIndex: 'createdTime',
      width: 188,
      sortable: {
        sortDirections: ['ascend', 'descend'],
        // true 表示服务端排序，组件不再对当前页数据重排
        sorter: true,
      },
    },
    {
      title: t('searchTable.columns.status'),
      dataIndex: 'status',
      width: 92,
      slotName: 'status',
    },
    {
      title: t('searchTable.columns.operations'),
      dataIndex: 'operations',
      width: 156,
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

  // 筛选条件由「实时查询」组件持有，页面只记住最近一次条件，翻页/刷新时复用
  const lastQuery = ref<Record<string, any>>({});
  const buildSearchParams = (current: number) => {
    const params: Record<string, unknown> = {
      ...basePagination,
      current,
      ...lastQuery.value,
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
  // 组件里条件一改动就抛出来：记住条件并回到第一页
  const handleQuery = (values: Record<string, any>) => {
    lastQuery.value = values;
    search();
  };
  const onPageChange = (current: number) => {
    // 翻页时保留当前查询与排序条件，否则会退回全量数据
    fetchData(buildSearchParams(current));
  };

  const onSorterChange = (dataIndex: string, direction: string) => {
    sorter.field = direction ? dataIndex : '';
    sorter.direction = (direction || '') as '' | 'ascend' | 'descend';
    search();
  };

  fetchData();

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

  const handleChange = ({
    column,
    index,
    checked,
  }: {
    column: Column;
    index: number;
    checked: boolean;
  }) => {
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

  const handleColumnSort = ({
    oldIndex,
    newIndex,
  }: {
    oldIndex: number;
    newIndex: number;
  }) => {
    exchangeArray(cloneColumns.value, oldIndex, newIndex);
    exchangeArray(showColumns.value, oldIndex, newIndex);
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
</style>
