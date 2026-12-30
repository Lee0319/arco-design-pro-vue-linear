<template>
  <div class="container">
    <a-space direction="vertical" fill :size="16">
      <page-header
        :title="t('networkTopology.title')"
        :subtitle="t('networkTopology.desc')"
        :show-back="false"
      />

      <a-space direction="vertical" fill :size="12">
        <a-typography-title :heading="5">
          {{ t('networkTopology.section.overview') }}
        </a-typography-title>

        <a-grid :cols="24" :col-gap="16" :row-gap="16">
          <a-grid-item :span="{ xs: 24, md: 24, lg: 12, xl: 12 }">
            <overview-card
              icon="icon-computer"
              :title="t('networkTopology.devices.title')"
              @link="go('NetworkDevices')"
            >
              <a-space direction="vertical" fill :size="16">
                <a-grid :cols="{ xs: 1, sm: 3 }" :col-gap="16">
                  <a-grid-item>
                    <a-statistic
                      :title="t('networkTopology.devices.total')"
                      :value="TOPOLOGY.devices.total"
                    />
                  </a-grid-item>
                  <a-grid-item>
                    <a-statistic
                      :title="t('networkTopology.devices.online')"
                      :value="TOPOLOGY.devices.online"
                    />
                  </a-grid-item>
                  <a-grid-item>
                    <a-statistic
                      :title="t('networkTopology.devices.offline')"
                      :value="TOPOLOGY.devices.offline"
                    />
                  </a-grid-item>
                </a-grid>

                <a-space wrap :size="16">
                  <a-badge
                    status="success"
                    :text="`${t('networkTopology.status.online')} ${TOPOLOGY.devices.online}`"
                  />
                  <a-badge
                    status="warning"
                    :text="`${t('networkTopology.status.standby')} ${TOPOLOGY.devices.standby}`"
                  />
                  <a-badge
                    status="normal"
                    :text="`${t('networkTopology.status.offline')} ${TOPOLOGY.devices.offline}`"
                  />
                </a-space>

                <a-table
                  :columns="roleColumns"
                  :data="TOPOLOGY.roleStats"
                  :pagination="false"
                  row-key="role"
                >
                  <template #role="{ record }">
                    {{ t(`networkTopology.role.${record.role}`) }}
                  </template>
                </a-table>
              </a-space>
            </overview-card>
          </a-grid-item>

          <a-grid-item :span="{ xs: 24, md: 12, lg: 6, xl: 6 }">
            <overview-card
              icon="icon-link"
              :title="t('networkTopology.links.title')"
              @link="go('NetworkTraffic')"
            >
              <a-space direction="vertical" fill :size="16">
                <a-grid :cols="{ xs: 1, sm: 3 }" :col-gap="16">
                  <a-grid-item>
                    <a-statistic
                      :title="t('networkTopology.links.total')"
                      :value="TOPOLOGY.links.total"
                    />
                  </a-grid-item>
                  <a-grid-item>
                    <a-statistic
                      :title="t('networkTopology.links.healthy')"
                      :value="TOPOLOGY.links.healthy"
                    />
                  </a-grid-item>
                  <a-grid-item>
                    <a-statistic
                      :title="t('networkTopology.links.down')"
                      :value="TOPOLOGY.links.down"
                    />
                  </a-grid-item>
                </a-grid>

                <a-space direction="vertical" fill :size="8">
                  <a-typography-text type="secondary">
                    {{ t('networkTopology.links.utilization') }}
                  </a-typography-text>
                  <a-progress
                    :percent="TOPOLOGY.links.utilization / 100"
                    :show-text="false"
                    size="small"
                  />
                  <a-typography-text type="secondary">
                    {{ TOPOLOGY.links.utilization }}%
                  </a-typography-text>
                </a-space>
              </a-space>
            </overview-card>
          </a-grid-item>

          <a-grid-item :span="{ xs: 24, md: 12, lg: 6, xl: 6 }">
            <overview-card
              icon="icon-cloud"
              :title="t('networkTopology.controllers.title')"
            >
              <a-grid :cols="{ xs: 1, sm: 3 }" :col-gap="16">
                <a-grid-item>
                  <a-statistic
                    :title="t('networkTopology.controllers.master')"
                    :value="TOPOLOGY.controllers.master"
                  />
                </a-grid-item>
                <a-grid-item>
                  <a-statistic
                    :title="t('networkTopology.controllers.standby')"
                    :value="TOPOLOGY.controllers.standby"
                  />
                </a-grid-item>
                <a-grid-item>
                  <a-statistic
                    :title="t('networkTopology.controllers.connections')"
                    :value="TOPOLOGY.controllers.connections"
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
import { TOPOLOGY } from './mock';

const { t } = useI18n();
const router = useRouter();

const roleColumns = computed<TableColumnData[]>(() => [
  { title: t('networkTopology.roleTitle'), dataIndex: 'role', slotName: 'role' },
  { title: t('networkTopology.devices.total'), dataIndex: 'total', align: 'right' },
  { title: t('networkTopology.devices.online'), dataIndex: 'online', align: 'right' },
  { title: t('networkTopology.devices.offline'), dataIndex: 'offline', align: 'right' },
]);

const go = (name: string) => {
  router.push({ name });
};
</script>

<script lang="ts">
export default {
  name: 'NetworkTopology',
};
</script>
