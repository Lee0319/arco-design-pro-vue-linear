<template>
  <div class="container">
    <a-form
      ref="formRef"
      layout="horizontal"
      label-align="left"
      :model="formData"
    >
      <a-card class="general-card">
        <page-header :title="$t('menu.form.group')" />
        <div class="section-title">
          {{ $t('groupForm.title.video') }}
        </div>
        <a-row :gutter="40">
          <a-col :xs="24" :sm="24" :md="12" :lg="12" :xl="8" :xxl="8">
            <a-form-item
              :label="$t('groupForm.form.label.video.mode')"
              field="video.mode"
            >
              <a-select :placeholder="$t('groupForm.placeholder.video.mode')">
                <a-option value="custom">自定义</a-option>
                <a-option value="mode1">模式1</a-option>
                <a-option value="mode2">模式2</a-option>
              </a-select>
            </a-form-item>
          </a-col>
          <a-col :xs="24" :sm="24" :md="12" :lg="12" :xl="8" :xxl="8">
            <a-form-item
              :label="$t('groupForm.form.label.video.acquisition.resolution')"
              field="video.acquisition.resolution"
            >
              <a-select
                :placeholder="
                  $t('groupForm.placeholder.video.acquisition.resolution')
                "
              >
                <a-option value="resolution1">分辨率1</a-option>
                <a-option value="resolution2">分辨率2</a-option>
                <a-option value="resolution3">分辨率3</a-option>
              </a-select>
            </a-form-item>
          </a-col>
          <a-col :xs="24" :sm="24" :md="12" :lg="12" :xl="8" :xxl="8">
            <a-form-item
              :label="$t('groupForm.form.label.video.acquisition.frameRate')"
              field="video.acquisition.frameRate"
            >
              <a-input
                :placeholder="
                  $t('groupForm.placeholder.video.acquisition.frameRate')
                "
              >
                <template #append> fps </template>
              </a-input>
            </a-form-item>
          </a-col>
          <a-col :xs="24" :sm="24" :md="12" :lg="12" :xl="8" :xxl="8">
            <a-form-item
              :label="$t('groupForm.form.label.video.encoding.resolution')"
              field="video.encoding.resolution"
            >
              <a-select
                :placeholder="
                  $t('groupForm.placeholder.video.encoding.resolution')
                "
              >
                <a-option value="resolution1">分辨率1</a-option>
                <a-option value="resolution2">分辨率2</a-option>
                <a-option value="resolution3">分辨率3</a-option>
              </a-select>
            </a-form-item>
          </a-col>
          <a-col :xs="24" :sm="24" :md="12" :lg="12" :xl="8" :xxl="8">
            <a-form-item
              :label="$t('groupForm.form.label.video.encoding.rate.min')"
              field="video.encoding.rate.min"
            >
              <a-input
                :placeholder="
                  $t('groupForm.placeholder.video.encoding.rate.min')
                "
                add-after="bps"
              >
                <template #append> bps </template>
              </a-input>
            </a-form-item>
          </a-col>
          <a-col :xs="24" :sm="24" :md="12" :lg="12" :xl="8" :xxl="8">
            <a-form-item
              :label="$t('groupForm.form.label.video.encoding.rate.max')"
              field="video.encoding.rate.max"
            >
              <a-input
                :placeholder="
                  $t('groupForm.placeholder.video.encoding.rate.max')
                "
              >
                <template #append> bps </template>
              </a-input>
            </a-form-item>
          </a-col>
          <a-col :xs="24" :sm="24" :md="12" :lg="12" :xl="8" :xxl="8">
            <a-form-item
              :label="$t('groupForm.form.label.video.encoding.rate.default')"
              field="video.encoding.rate.default"
            >
              <a-input
                :placeholder="
                  $t('groupForm.placeholder.video.encoding.rate.default')
                "
              >
                <template #append> bps </template>
              </a-input>
            </a-form-item>
          </a-col>
          <a-col :xs="24" :sm="24" :md="12" :lg="12" :xl="8" :xxl="8">
            <a-form-item
              :label="$t('groupForm.form.label.video.encoding.frameRate')"
              field="video.encoding.frameRate"
            >
              <a-input
                :placeholder="
                  $t('groupForm.placeholder.video.encoding.frameRate')
                "
              >
                <template #append> fps </template>
              </a-input>
            </a-form-item>
          </a-col>
          <a-col :xs="24" :sm="24" :md="12" :lg="12" :xl="8" :xxl="8">
            <a-form-item
              :label="$t('groupForm.form.label.video.encoding.profile')"
              field="video.encoding.profile"
            >
              <a-input
                :placeholder="
                  $t('groupForm.placeholder.video.encoding.profile')
                "
              >
                <template #append> bps </template>
              </a-input>
            </a-form-item>
          </a-col>
        </a-row>
        <a-divider class="section-divider" />
        <div class="section-title">
          {{ $t('groupForm.title.audio') }}
        </div>
        <a-row :gutter="40">
          <a-col :xs="24" :sm="24" :md="12" :lg="12" :xl="8" :xxl="8">
            <a-form-item
              :label="$t('groupForm.form.label.audio.mode')"
              field="audio.mode"
            >
              <a-select :placeholder="$t('groupForm.placeholder.audio.mode')">
                <a-option value="custom">自定义</a-option>
                <a-option value="mode1">模式1</a-option>
                <a-option value="mode2">模式2</a-option>
              </a-select>
            </a-form-item>
          </a-col>
          <a-col :xs="24" :sm="24" :md="12" :lg="12" :xl="8" :xxl="8">
            <a-form-item
              :label="$t('groupForm.form.label.audio.acquisition.channels')"
              field="audio.acquisition.channels"
            >
              <a-select
                :placeholder="
                  $t('groupForm.placeholder.audio.acquisition.channels')
                "
              >
                <a-option value="1">1</a-option>
                <a-option value="2">2</a-option>
                <a-option value="3">3</a-option>
              </a-select>
            </a-form-item>
          </a-col>
          <a-col :xs="24" :sm="24" :md="12" :lg="12" :xl="8" :xxl="8">
            <a-form-item
              :label="$t('groupForm.form.label.audio.encoding.channels')"
              field="audio.encoding.channels"
            >
              <a-input
                :placeholder="
                  $t('groupForm.placeholder.audio.encoding.channels')
                "
              >
                <template #append> bps </template>
              </a-input>
            </a-form-item>
          </a-col>
          <a-col :xs="24" :sm="24" :md="12" :lg="12" :xl="8" :xxl="8">
            <a-form-item
              :label="$t('groupForm.form.label.audio.encoding.rate')"
              field="audio.encoding.rate"
            >
              <a-input
                :placeholder="$t('groupForm.placeholder.audio.encoding.rate')"
              >
                <template #append> bps </template>
              </a-input>
            </a-form-item>
          </a-col>

          <a-col :xs="24" :sm="24" :md="12" :lg="12" :xl="8" :xxl="8">
            <a-form-item
              :label="$t('groupForm.form.label.audio.encoding.profile')"
              field="audio.encoding.profile"
            >
              <a-input
                :placeholder="
                  $t('groupForm.placeholder.audio.encoding.profile')
                "
              >
                <template #append> fps </template>
              </a-input>
            </a-form-item>
          </a-col>
        </a-row>
        <a-divider class="section-divider" />
        <div class="section-title">
          {{ $t('groupForm.title.description') }}
        </div>
        <a-form-item
          :label="$t('groupForm.form.label.parameterDescription')"
          field="audio.approvers"
        >
          <a-textarea :placeholder="$t('groupForm.placeholder.description')" />
        </a-form-item>
        <div class="actions">
          <a-space>
            <a-button>
              {{ $t('groupForm.reset') }}
            </a-button>
            <a-button type="primary" :loading="loading" @click="onSubmitClick">
              {{ $t('groupForm.submit') }}
            </a-button>
          </a-space>
        </div>
      </a-card>
    </a-form>
  </div>
</template>

<script lang="ts" setup>
  import { ref } from 'vue';
  import { FormInstance } from '@arco-design/web-vue/es/form';
  import useLoading from '@/hooks/loading';
  import PageHeader from '@/components/business/page-header.vue';

  const formData = ref({});
  const formRef = ref<FormInstance>();
  const { loading, setLoading } = useLoading();
  const onSubmitClick = async () => {
    const res = await formRef.value?.validate();
    if (!res) {
      setLoading(true);
    }
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  };
</script>

<script lang="ts">
  export default {
    name: 'Group',
  };
</script>

<style scoped lang="less">
  .container {
    overflow: hidden;
  }

  // 标签固定 128px，控件列自适应剩余宽度
  :deep(.arco-form-item-label-col) {
    flex: 0 0 128px;
    max-width: 128px;
  }

  // 标签单行展示，避免 7 字标签在 120px 内折行
  :deep(.arco-form-item-label) {
    white-space: nowrap;
  }

  :deep(.arco-form-item-wrapper-col) {
    flex: 1 1 0;
    width: 0;
    min-width: 0;
  }

  // 单卡片内分区标题
  // 卡片撑满内容区高度
  .container {
    display: flex;
    flex-direction: column;

    :deep(.arco-form) {
      display: flex;
      flex: 1;
      flex-direction: column;
    }

    :deep(.general-card) {
      flex: 1;
    }
  }

  .section-title {
    margin-bottom: 16px;
    color: var(--color-text-1);
    font-size: 16px;
    font-weight: 600;
    line-height: 24px;
  }

  .section-divider {
    margin: 20px 0;
  }

  // 卡片及其内容纵向排列，操作条贴卡片底部
  :deep(.general-card) {
    display: flex;
    flex-direction: column;
  }

  :deep(.general-card .arco-card-body) {
    display: flex;
    flex: 1;
    flex-direction: column;
  }

  // 操作条铺满卡片宽度、紧贴卡片底边，并吸附在底部不随页面滚动
  .actions {
    position: sticky;
    bottom: 0;
    z-index: 9;
    // 左右负边距抵消卡片内边距，下边距抵消卡片底部内边距，让操作条贴到卡片底边
    margin: auto -20px -20px;
    padding: 16px 20px;
    background-color: var(--color-bg-2);
    text-align: right;
  }
</style>
