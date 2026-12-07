<template>
  <div class="container">
    <a-card class="general-card">
      <page-header :title="$t('basicProfile.title.form')">
        <template #extra>
          <a-space>
            <!-- 次要操作 -->
            <a-button type="secondary">
              {{ $t('basicProfile.secondaryAction') }}
            </a-button>
            <!-- 主要操作 -->
            <a-button type="primary">
              {{ $t('basicProfile.primaryAction') }}
            </a-button>
          </a-space>
        </template>
      </page-header>
      <a-steps v-model:current="step" class="steps">
        <a-step>{{ $t('basicProfile.steps.commit') }}</a-step>
        <a-step>{{ $t('basicProfile.steps.approval') }}</a-step>
        <a-step>{{ $t('basicProfile.steps.finish') }}</a-step>
      </a-steps>
      <a-divider class="section-divider" />
      <ProfileItem :loading="loading" :render-data="currentData" />
      <a-divider class="section-divider" />
      <ProfileItem :loading="preLoading" type="pre" :render-data="preData" />
      <a-divider class="section-divider" />
      <OperationLog />
    </a-card>
  </div>
</template>

<script lang="ts" setup>
  import { ref } from 'vue';
  import useLoading from '@/hooks/loading';
  import { queryProfileBasic, ProfileBasicRes } from '@/api/profile';
  import PageHeader from '@/components/business/page-header.vue';
  import ProfileItem from './components/profile-item.vue';
  import OperationLog from './components/operation-log.vue';

  const { loading, setLoading } = useLoading(true);
  const { loading: preLoading, setLoading: preSetLoading } = useLoading(true);
  const currentData = ref<ProfileBasicRes>({} as ProfileBasicRes);
  const preData = ref<ProfileBasicRes>({} as ProfileBasicRes);
  const step = ref(1);
  const fetchCurrentData = async () => {
    try {
      const { data } = await queryProfileBasic();
      currentData.value = data;
      step.value = 2;
    } catch (err) {
      // you can report use errorHandler or other
    } finally {
      setLoading(false);
    }
  };
  const fetchPreData = async () => {
    try {
      const { data } = await queryProfileBasic();
      preData.value = data;
    } catch (err) {
      // you can report use errorHandler or other
    } finally {
      preSetLoading(false);
    }
  };
  fetchCurrentData();
  fetchPreData();
</script>

<script lang="ts">
  export default {
    name: 'Basic',
  };
</script>

<style scoped lang="less">
  .steps {
    max-width: 548px;
    margin: 0 auto 10px;
  }

  .section-divider {
    margin: 20px 0;
  }
</style>
