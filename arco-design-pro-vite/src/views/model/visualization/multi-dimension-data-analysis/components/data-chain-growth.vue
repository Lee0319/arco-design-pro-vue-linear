<template>
  <div class="row-wrap">
    <a-row :gutter="20">
      <a-col :span="6">
        <ChainItem
          :title="$t('multiDAnalysis.card.title.retentionTrends')"
          quota="retentionTrends"
          chart-type="line"
        />
      </a-col>
      <a-col :span="6">
        <ChainItem
          :title="$t('multiDAnalysis.card.title.userRetention')"
          quota="userRetention"
          chart-type="bar"
        />
      </a-col>
      <a-col :span="6">
        <ChainItem
          :title="$t('multiDAnalysis.card.title.contentConsumptionTrends')"
          quota="contentConsumptionTrends"
          chart-type="line"
        />
      </a-col>
      <a-col :span="6">
        <ChainItem
          :title="$t('multiDAnalysis.card.title.contentConsumption')"
          quota="contentConsumption"
          chart-type="bar"
        />
      </a-col>
    </a-row>
  </div>
</template>

<script lang="ts" setup>
  import ChainItem from './chain-item.vue';
</script>

<style scoped lang="less">
  // a-row 的 gutter 会给行加负 margin（gutter 20 → margin: 0 -10px），
  // 行比父容器宽 20px 导致页面出现横向滚动条；
  // 溢出部分是列内边距留出的不可见空白，直接裁掉，卡片对齐不变
  .row-wrap {
    overflow: hidden;
  }
</style>
