<template>
  <div class="container">
    <a-space direction="vertical" fill :size="16">
      <page-header
        :title="t('modelOverview.title')"
        :subtitle="t('modelOverview.desc')"
        :show-back="false"
      />

      <a-space direction="vertical" fill :size="12">
        <a-typography-title :heading="5">
          {{ t('modelOverview.section.compute') }}
        </a-typography-title>

        <a-grid :cols="24" :col-gap="16" :row-gap="16">
          <a-grid-item :span="{ xs: 24, md: 24, lg: 14, xl: 14 }">
            <overview-card
              icon="icon-computer"
              :title="t('modelOverview.hardware.title')"
              :tag="hardwareTag"
              @link="go('ModelWarehouse')"
            >
              <a-space direction="vertical" fill :size="16">
                <a-grid :cols="{ xs: 1, sm: 2, md: 3 }" :col-gap="16">
                  <a-grid-item>
                    <a-statistic
                      :title="t('modelOverview.nodes')"
                      :value="HARDWARE.nodes"
                    >
                      <template #suffix
                        >&#160;{{ t('modelOverview.unit.node') }}</template
                      >
                    </a-statistic>
                  </a-grid-item>
                  <a-grid-item>
                    <a-statistic
                      :title="t('modelOverview.gpu')"
                      :value="HARDWARE.gpu"
                    >
                      <template #suffix
                        >&#160;{{ t('modelOverview.unit.gpu') }}</template
                      >
                    </a-statistic>
                  </a-grid-item>
                  <a-grid-item>
                    <a-statistic
                      :title="t('modelOverview.vram')"
                      :value="HARDWARE.vram"
                      show-group-separator
                    >
                      <template #suffix
                        >&#160;{{ t('modelOverview.unit.vram') }}</template
                      >
                    </a-statistic>
                  </a-grid-item>
                </a-grid>

                <a-space wrap :size="16">
                  <a-badge
                    v-for="item in nodeStatus"
                    :key="item.key"
                    :status="item.status"
                    :text="`${item.label} ${item.value}`"
                  />
                </a-space>

                <a-table
                  :columns="vendorColumns"
                  :data="HARDWARE.vendors"
                  :pagination="false"
                  row-key="name"
                >
                  <template #count="{ record }">
                    {{ record.count }} {{ t('modelOverview.unit.gpu') }}
                  </template>
                  <template #vram="{ record }">
                    {{ nf(record.vram) }} {{ t('modelOverview.unit.vram') }}
                  </template>
                </a-table>
              </a-space>
            </overview-card>
          </a-grid-item>

          <a-grid-item :span="{ xs: 24, md: 24, lg: 10, xl: 10 }">
            <overview-card
              icon="icon-dashboard"
              :title="t('modelOverview.usage.title')"
              :tag="t('modelOverview.usage.tag')"
              @link="go('ModelMonitor')"
            >
              <a-space direction="vertical" fill :size="16">
                <a-grid :cols="{ xs: 1, sm: 2, md: 3 }" :col-gap="16">
                  <a-grid-item v-for="item in usageItems" :key="item.key">
                    <a-space direction="vertical" fill :size="8">
                      <a-statistic :title="item.label" :value="item.value">
                        <template #suffix>%</template>
                      </a-statistic>
                      <a-progress
                        :percent="item.percent / 100"
                        :show-text="false"
                        size="small"
                      />
                      <a-typography-text type="secondary">
                        {{ item.hint }}
                      </a-typography-text>
                    </a-space>
                  </a-grid-item>
                </a-grid>

                <a-divider :margin="0" />

                <a-space direction="vertical" fill :size="8">
                  <a-typography-text type="secondary">
                    {{ t('modelOverview.monitor.title') }}
                  </a-typography-text>
                  <a-grid :cols="{ xs: 1, sm: 2, md: 3 }" :col-gap="16">
                    <a-grid-item>
                      <a-statistic
                        :title="t('modelOverview.monitor.temp')"
                        :value="USAGE.monitor.temp"
                      >
                        <template #suffix
                          >&#160;{{ t('modelOverview.unit.celsius') }}</template
                        >
                      </a-statistic>
                    </a-grid-item>
                    <a-grid-item>
                      <a-statistic
                        :title="t('modelOverview.monitor.power')"
                        :value="USAGE.monitor.power"
                        :precision="2"
                      >
                        <template #suffix
                          >&#160;{{ t('modelOverview.unit.kw') }}</template
                        >
                      </a-statistic>
                    </a-grid-item>
                    <a-grid-item>
                      <a-statistic
                        :title="t('modelOverview.monitor.yieldCountLabel')"
                        :value="USAGE.monitor.yieldCount"
                        :extra="t('modelOverview.monitor.yieldHint')"
                      >
                        <template #suffix
                          >&#160;{{ t('modelOverview.unit.times') }}</template
                        >
                      </a-statistic>
                    </a-grid-item>
                  </a-grid>
                </a-space>
              </a-space>
            </overview-card>
          </a-grid-item>
        </a-grid>
      </a-space>

      <a-space direction="vertical" fill :size="12">
        <a-typography-title :heading="5">
          {{ t('modelOverview.section.service') }}
        </a-typography-title>

        <a-grid :cols="24" :col-gap="16" :row-gap="16">
          <a-grid-item :span="{ xs: 24, md: 12, lg: 7, xl: 7 }">
            <overview-card
              icon="icon-thunderbolt"
              :title="t('modelOverview.inference.title')"
              @link="go('ModelInference')"
            >
              <a-space direction="vertical" fill :size="16">
                <a-space direction="vertical" fill :size="8">
                  <a-statistic :value="INFERENCE.total">
                    <template #suffix
                      >&#160;{{ t('modelOverview.inference.total') }}</template
                    >
                  </a-statistic>
                  <a-space wrap :size="12">
                    <a-badge
                      status="success"
                      :text="`${t('modelOverview.inference.running')} ${
                        INFERENCE.running
                      }`"
                    />
                    <a-badge
                      status="processing"
                      :text="`${t('modelOverview.inference.starting')} ${
                        INFERENCE.starting
                      }`"
                    />
                  </a-space>
                </a-space>

                <a-divider :margin="0" />

                <a-grid :cols="{ xs: 1, sm: 3 }" :col-gap="16">
                  <a-grid-item>
                    <a-statistic
                      :title="t('modelOverview.inference.ready')"
                      :value="INFERENCE.ready"
                    >
                      <template #suffix>/{{ INFERENCE.readyTotal }}</template>
                    </a-statistic>
                  </a-grid-item>
                  <a-grid-item>
                    <a-statistic
                      :title="t('modelOverview.inference.pending')"
                      :value="INFERENCE.pending"
                    />
                  </a-grid-item>
                  <a-grid-item>
                    <a-statistic
                      :title="t('modelOverview.inference.sleeping')"
                      :value="INFERENCE.sleeping"
                    />
                  </a-grid-item>
                </a-grid>
              </a-space>
            </overview-card>
          </a-grid-item>

          <a-grid-item :span="{ xs: 24, md: 12, lg: 11, xl: 11 }">
            <overview-card
              icon="icon-bar-chart"
              :title="t('modelOverview.tokens.title')"
              :tag="t('modelOverview.tokens.tag')"
              @link="go('ModelUsage')"
            >
              <a-space direction="vertical" fill :size="16">
                <a-grid :cols="24" :col-gap="16">
                  <a-grid-item :span="{ xs: 24, sm: 8 }">
                    <a-statistic
                      :title="t('modelOverview.tokens.totalLabel')"
                      :value="TOKENS.total"
                      :precision="2"
                    >
                      <template #suffix
                        >&#160;{{ t('modelOverview.tokens.yi') }}
                        {{ t('modelOverview.tokens.total') }}</template
                      >
                    </a-statistic>
                  </a-grid-item>
                  <a-grid-item :span="{ xs: 24, sm: 16 }">
                    <token-usage-chart
                      :values="TOKENS.series"
                      :labels="tokenAxis"
                    />
                  </a-grid-item>
                </a-grid>

                <a-divider :margin="0" />

                <a-grid :cols="{ xs: 1, sm: 3 }" :col-gap="16">
                  <a-grid-item>
                    <a-statistic
                      :title="t('modelOverview.tokens.input')"
                      :value="TOKENS.input"
                      :precision="2"
                    >
                      <template #suffix
                        >&#160;{{ t('modelOverview.tokens.yi') }}</template
                      >
                    </a-statistic>
                  </a-grid-item>
                  <a-grid-item>
                    <a-statistic
                      :title="t('modelOverview.tokens.output')"
                      :value="TOKENS.output"
                      :precision="2"
                      show-group-separator
                    >
                      <template #suffix
                        >&#160;{{ t('modelOverview.tokens.wan') }}</template
                      >
                    </a-statistic>
                  </a-grid-item>
                  <a-grid-item>
                    <a-space direction="vertical" fill :size="8">
                      <a-statistic
                        :title="t('modelOverview.tokens.requests')"
                        :value="TOKENS.requests"
                        show-group-separator
                      />
                      <a-typography-text type="secondary">
                        <icon-info-circle />
                        {{
                          t('modelOverview.tokens.unreported', {
                            count: nf(TOKENS.unreported),
                          })
                        }}
                      </a-typography-text>
                    </a-space>
                  </a-grid-item>
                </a-grid>
              </a-space>
            </overview-card>
          </a-grid-item>

          <a-grid-item :span="{ xs: 24, md: 24, lg: 6, xl: 6 }">
            <overview-card
              icon="icon-layers"
              :title="t('modelOverview.tasks.title')"
              :tag="t('modelOverview.tasks.tag')"
              @link="go('ModelMonitor')"
            >
              <a-list :bordered="false" :split="true">
                <a-list-item
                  v-for="task in taskRows"
                  :key="task.key"
                  class="task-row"
                  @click="goTask(task)"
                >
                  <a-space :size="8">
                    <component :is="task.icon" />
                    <span>{{ task.label }}</span>
                  </a-space>
                  <template #extra>
                    <a-space :size="4">
                      <a-typography-text bold>
                        {{ task.count }}
                      </a-typography-text>
                      <icon-right />
                    </a-space>
                  </template>
                </a-list-item>
              </a-list>
            </overview-card>
          </a-grid-item>

          <a-grid-item :span="24">
            <overview-card
              icon="icon-clock-circle"
              :title="t('modelOverview.quality.title')"
              :tag="t('modelOverview.quality.tag')"
              @link="go('ModelMonitor')"
            >
              <a-grid :cols="{ xs: 1, sm: 2, md: 3, lg: 5 }" :col-gap="16">
                <a-grid-item>
                  <a-statistic
                    :title="t('modelOverview.quality.rps')"
                    :value="QUALITY.rps"
                    :precision="1"
                  >
                    <template #suffix
                      >&#160;{{ t('modelOverview.unit.reqPerSec') }}</template
                    >
                  </a-statistic>
                </a-grid-item>
                <a-grid-item>
                  <a-statistic
                    :title="t('modelOverview.quality.sessions')"
                    :value="QUALITY.sessions"
                  />
                </a-grid-item>
                <a-grid-item>
                  <a-statistic
                    :title="t('modelOverview.quality.errorRate')"
                    :value="QUALITY.errorRate"
                    :precision="1"
                  >
                    <template #suffix>%</template>
                  </a-statistic>
                </a-grid-item>
                <a-grid-item>
                  <a-statistic
                    :title="t('modelOverview.quality.ttft')"
                    :value="QUALITY.ttft"
                    :precision="1"
                  >
                    <template #suffix
                      >&#160;{{ t('modelOverview.unit.second') }}</template
                    >
                  </a-statistic>
                </a-grid-item>
                <a-grid-item>
                  <a-statistic
                    :title="t('modelOverview.quality.queue')"
                    :value="QUALITY.queue"
                    :precision="1"
                  />
                </a-grid-item>
              </a-grid>
            </overview-card>
          </a-grid-item>
        </a-grid>
      </a-space>
    </a-space>
  </div>
</template>

<script lang="ts" setup>
  import { computed } from 'vue';
  import { useI18n } from 'vue-i18n';
  import { useRouter } from 'vue-router';
  import type { TableColumnData } from '@arco-design/web-vue/es/table/interface';
  import PageHeader from '@/components/business/page-header.vue';
  import OverviewCard from '@/components/business/overview-card.vue';
  import TokenUsageChart from './components/token-usage-chart.vue';
  import { HARDWARE, INFERENCE, QUALITY, TASKS, TOKENS, USAGE } from './mock';

  const { t } = useI18n();
  const router = useRouter();

  const nf = (value: number) => value.toLocaleString('en-US');

  const hardwareTag = computed(() =>
    t('modelOverview.hardware.tag', {
      brands: HARDWARE.brands,
      models: HARDWARE.models,
    })
  );

  const nodeStatus = computed(() => [
    {
      key: 'online',
      status: 'success' as const,
      label: t('modelOverview.status.online'),
      value: HARDWARE.nodeStatus.online,
    },
    {
      key: 'connecting',
      status: 'warning' as const,
      label: t('modelOverview.status.connecting'),
      value: HARDWARE.nodeStatus.connecting,
    },
    {
      key: 'offline',
      status: 'normal' as const,
      label: t('modelOverview.status.offline'),
      value: HARDWARE.nodeStatus.offline,
    },
  ]);

  const usageItems = computed(() => [
    {
      key: 'alloc',
      label: t('modelOverview.usage.alloc'),
      value: USAGE.alloc.percent,
      percent: USAGE.alloc.percent,
      hint: t('modelOverview.usage.allocHint', {
        used: USAGE.alloc.used,
        total: USAGE.alloc.total,
      }),
    },
    {
      key: 'util',
      label: t('modelOverview.usage.util'),
      value: USAGE.util.percent,
      percent: USAGE.util.percent,
      hint: t('modelOverview.usage.utilHint'),
    },
    {
      key: 'vram',
      label: t('modelOverview.usage.vram'),
      value: USAGE.vram.percent,
      percent: USAGE.vram.percent,
      hint: `${nf(USAGE.vram.used)} / ${nf(USAGE.vram.total)} ${t(
        'modelOverview.unit.vram'
      )}`,
    },
  ]);

  const vendorColumns = computed<TableColumnData[]>(() => [
    { title: t('modelOverview.vendor.title'), dataIndex: 'name' },
    {
      title: t('modelOverview.vendor.model'),
      dataIndex: 'model',
      ellipsis: true,
      tooltip: true,
    },
    {
      title: t('modelOverview.vendor.count'),
      dataIndex: 'count',
      slotName: 'count',
      align: 'right',
    },
    {
      title: t('modelOverview.vendor.vram'),
      dataIndex: 'vram',
      slotName: 'vram',
      align: 'right',
    },
  ]);

  const tokenAxis = computed(() =>
    [0, 1, 2, 3, 4].map((i) => t(`modelOverview.tokens.axis.${i}`))
  );

  const taskRows = computed(() =>
    TASKS.map((task) => ({
      ...task,
      label: t(`modelOverview.tasks.${task.key}`),
    }))
  );

  const go = (name: string) => {
    router.push({ name });
  };

  const goTask = (task: { key: string }) => {
    go(task.key === 'batch' ? 'ModelBatchInference' : 'ModelMonitor');
  };
</script>

<script lang="ts">
  export default {
    name: 'ModelOverview',
  };
</script>

<style scoped lang="less">
  // 可点击的任务行：仅交互提示，不改外观
  .task-row {
    cursor: pointer;
  }
</style>
