<template>
  <div class="container">
    <a-spin :loading="loading" style="width: 100%">
      <a-card class="general-card">
        <page-header
          :title="$t('stepForm.step.title')"
          center-extra
          @back="handleBack"
        >
          <template #extra>
            <a-steps v-model:current="step" small class="steps">
              <a-step>{{ $t('stepForm.step.title.baseInfo') }}</a-step>
              <a-step>{{ $t('stepForm.step.title.channel') }}</a-step>
              <a-step>{{ $t('stepForm.step.title.finish') }}</a-step>
            </a-steps>
          </template>
        </page-header>
        <div class="wrapper">
          <keep-alive>
            <BaseInfo v-if="step === 1" @change-step="changeStep" />
            <ChannelInfo v-else-if="step === 2" @change-step="changeStep" />
            <Success v-else-if="step === 3" @change-step="changeStep" />
          </keep-alive>
        </div>
      </a-card>
    </a-spin>
  </div>
</template>

<script lang="ts" setup>
  import { ref } from 'vue';
  import { useRouter } from 'vue-router';
  import useLoading from '@/hooks/loading';
  import {
    submitChannelForm,
    BaseInfoModel,
    ChannelInfoModel,
    UnitChannelModel,
  } from '@/api/form';
  import PageHeader from '@/components/business/page-header.vue';
  import BaseInfo from './components/base-info.vue';
  import ChannelInfo from './components/channel-info.vue';
  import Success from './components/success.vue';

  const router = useRouter();
  const { loading, setLoading } = useLoading(false);
  const step = ref(1);

  // 页头返回：优先回退上一步，首步时退出当前页
  const handleBack = () => {
    if (step.value > 1) {
      step.value -= 1;
      return;
    }
    router.back();
  };
  const submitModel = ref<UnitChannelModel>({} as UnitChannelModel);
  const submitForm = async () => {
    setLoading(true);
    try {
      await submitChannelForm(submitModel.value); // The mock api default success
      step.value = 3;
      submitModel.value = {} as UnitChannelModel; // init
    } catch (err) {
      // you can report use errorHandler or other
    } finally {
      setLoading(false);
    }
  };
  const changeStep = (
    direction: string | number,
    model: BaseInfoModel | ChannelInfoModel
  ) => {
    if (typeof direction === 'number') {
      step.value = direction;
      return;
    }

    if (direction === 'forward' || direction === 'submit') {
      submitModel.value = {
        ...submitModel.value,
        ...model,
      };
      if (direction === 'submit') {
        submitForm();
        return;
      }
      step.value += 1;
    } else if (direction === 'backward') {
      step.value -= 1;
    }
  };
</script>

<script lang="ts">
  export default {
    name: 'Step',
  };
</script>

<style scoped lang="less">
  // 卡片撑满内容区高度
  .container {
    display: flex;
    flex-direction: column;

    :deep(.arco-spin) {
      display: flex;
      flex: 1;
      flex-direction: column;
    }

    :deep(.general-card) {
      flex: 1;
    }
  }

  .steps {
    width: 580px;
  }

  .wrapper {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 64px 0;
    background-color: var(--color-bg-2);
    :deep(.arco-form) {
      .arco-form-item {
        &:last-child {
          margin-top: 20px;
        }
      }
    }
  }
</style>
