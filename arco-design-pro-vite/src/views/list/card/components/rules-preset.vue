<template>
  <div class="list-wrap">
    <a-row class="list-row" :gutter="20">
      <a-col
        v-for="item in listData"
        :key="item.id"
        :xs="24"
        :sm="12"
        :md="12"
        :lg="8"
        :xl="8"
        :xxl="6"
        class="list-col"
        style="min-height: 140px"
      >
        <CardWrap
          :loading="loading"
          :title="item.title"
          :description="item.description"
          :default-value="item.enable"
          :action-type="item.actionType"
          :tag-text="$t('cardList.preset.tag')"
        >
          <template #skeleton>
            <a-skeleton :animation="true">
              <a-skeleton-line :widths="['100%', '40%']" :rows="2" />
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
  import { queryRulesPresetList, ServiceRecord } from '@/api/list';
  import useRequest from '@/hooks/request';
  import CardWrap from './card-wrap.vue';

  const props = defineProps<{ newRecords?: ServiceRecord[] }>();

  const defaultValue: ServiceRecord[] = new Array(24).fill({});
  const { loading, response: renderData } = useRequest<ServiceRecord[]>(
    queryRulesPresetList,
    defaultValue
  );

  // 新建的卡片优先排在前面
  const listData = computed(() => [
    ...(props.newRecords ?? []),
    ...(renderData.value ?? []),
  ]);
</script>

<style scoped lang="less"></style>
