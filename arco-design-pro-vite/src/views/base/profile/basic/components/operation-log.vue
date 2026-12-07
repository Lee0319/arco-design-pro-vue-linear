<template>
  <div class="operation-log">
    <div class="section-title">
      {{ $t('basicProfile.title.operationLog') }}
    </div>
    <a-spin :loading="loading" style="width: 100%">
      <a-table :data="renderData" size="medium">
        <template #columns>
          <a-table-column
            :title="$t('basicProfile.column.contentNumber')"
            data-index="contentNumber"
          />
          <a-table-column
            :title="$t('basicProfile.column.updateContent')"
            data-index="updateContent"
          />
          <a-table-column
            :title="$t('basicProfile.column.status')"
            data-index="status"
          >
            <template #cell="{ record }">
              <a-badge
                :status="record.status === 1 ? 'success' : 'processing'"
                :text="
                  record.status === 1
                    ? $t('basicProfile.cell.pass')
                    : $t('basicProfile.cell.auditing')
                "
              />
            </template>
          </a-table-column>
          <a-table-column
            :title="$t('basicProfile.column.updateTime')"
            data-index="updateTime"
          />
          <a-table-column :title="$t('basicProfile.column.operation')">
            <template #cell>
              <a-button type="text">{{
                $t('basicProfile.cell.view')
              }}</a-button>
            </template>
          </a-table-column>
        </template>
      </a-table>
    </a-spin>
  </div>
</template>

<script lang="ts" setup>
  import { ref } from 'vue';
  import { queryOperationLog, operationLogRes } from '@/api/profile';
  import useLoading from '@/hooks/loading';

  const { loading, setLoading } = useLoading(true);
  const renderData = ref<operationLogRes>([]);
  const fetchData = async () => {
    try {
      const { data } = await queryOperationLog();
      renderData.value = data;
    } catch (err) {
      // you can report use errorHandler or other
    } finally {
      setLoading(false);
    }
  };
  fetchData();
</script>

<style scoped lang="less">
  .section-title {
    margin-bottom: 16px;
    color: var(--color-text-1);
    font-size: 16px;
    font-weight: 600;
    line-height: 24px;
  }

  :deep(.arco-table-th) {
    &:last-child {
      .arco-table-th-item-title {
        margin-left: 16px;
      }
    }
  }
</style>
