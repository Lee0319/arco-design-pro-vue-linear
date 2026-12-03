<template>
  <div class="list-wrap">
    <a-row class="list-row" :gutter="20">
      <a-col
        v-for="item in listData"
        :key="item.id"
        class="list-col"
        :xs="24"
        :sm="12"
        :md="12"
        :lg="8"
        :xl="8"
        :xxl="6"
      >
        <CardWrap
          :loading="loading"
          :title="item.title"
          :description="item.description"
          :default-value="item.enable"
          :action-type="item.actionType"
          :icon="item.icon"
          :open-txt="$t('cardList.content.inspection')"
          :close-txt="$t('cardList.content.delete')"
          :show-tag="false"
        >
          <a-descriptions
            style="margin-top: 20px"
            :data="item.data"
            layout="inline-horizontal"
            :column="{ xs: 1, sm: 2, md: 2, lg: 2 }"
          />
          <template #skeleton>
            <a-skeleton :animation="true">
              <a-skeleton-line
                :widths="['50%', '50%', '100%', '40%']"
                :rows="4"
              />
              <a-skeleton-line :widths="['40%']" :rows="1" />
            </a-skeleton>
          </template>
        </CardWrap>
      </a-col>
    </a-row>
  </div>
</template>

<script lang="ts" setup>
  import { computed } from 'vue';
  import { queryInspectionList, ServiceRecord } from '@/api/list';
  import useRequest from '@/hooks/request';
  import CardWrap from './card-wrap.vue';

  const props = defineProps<{ newRecords?: ServiceRecord[] }>();

  const defaultValue: ServiceRecord[] = new Array(24).fill({});
  const { loading, response: renderData } = useRequest<ServiceRecord[]>(
    queryInspectionList,
    defaultValue
  );

  // 新建的卡片优先排在前面
  const listData = computed(() => [
    ...(props.newRecords ?? []),
    ...(renderData.value ?? []),
  ]);
</script>

<style scoped lang="less">
  .card-wrap {
    height: 100%;
    transition: all 0.3s;
    // 边框色统一在 card-wrap.vue 里定义（--color-border-2），此处不再重复
    &:hover {
      transform: translateY(-4px);
    }
    :deep(.arco-card-meta-description) {
      .arco-descriptions-item-label-inline {
        font-weight: normal;
      }
    }
  }
</style>
