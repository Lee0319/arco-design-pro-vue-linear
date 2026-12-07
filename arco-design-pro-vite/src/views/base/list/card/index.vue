<template>
  <div class="container">
    <!-- 这里只有一个 span=24 的列，gutter 只会给行加 -10px 负边距，
         在无内边距的 .container 里会撑出 10px 横向溢出并触发横向滚动条 -->
    <a-row align="stretch">
      <a-col :span="24">
        <a-card class="general-card">
          <page-header
            :title="$t('menu.list.cardList')"
            :show-back="false"
          />
          <!-- 复用「实时查询」组件：搜索框 + 分区切换 + 右侧操作区插槽 -->
          <realtime-query
            tab-key="tab"
            tab="content"
            :tab-options="tabOptions"
            :filters="[]"
            :search-placeholder="$t('cardList.searchInput.placeholder')"
            @update:tab="activeTab = $event"
          >
            <template #actions>
              <a-button type="primary" @click="createVisible = true">
                <template #icon>
                  <icon-plus />
                </template>
                {{ $t('cardList.create') }}
              </a-button>
            </template>
          </realtime-query>
          <QualityInspection
            v-if="activeTab === 'content'"
            :new-records="created.content"
          />
          <TheService
            v-if="activeTab === 'service'"
            :new-records="created.service"
          />
          <RulesPreset
            v-if="activeTab === 'preset'"
            :new-records="created.preset"
          />
        </a-card>
      </a-col>
    </a-row>

    <!-- 新建弹窗：表单数据只走前端 mock，不请求接口 -->
    <a-modal
      v-model:visible="createVisible"
      :title="$t('cardList.create')"
      width="520px"
      unmount-on-close
      @ok="handleCreate"
      @cancel="resetForm"
    >
      <a-form ref="formRef" :model="form" :rules="rules" layout="vertical">
        <a-form-item field="title" :label="$t('cardList.form.title')">
          <a-input
            v-model="form.title"
            :placeholder="$t('cardList.form.titlePlaceholder')"
          />
        </a-form-item>
        <a-form-item
          field="description"
          :label="$t('cardList.form.description')"
        >
          <a-textarea
            v-model="form.description"
            :placeholder="$t('cardList.form.descriptionPlaceholder')"
            :auto-size="{ minRows: 3, maxRows: 5 }"
          />
        </a-form-item>
      </a-form>
    </a-modal>
  </div>
</template>

<script lang="ts" setup>
  import { computed, reactive, ref } from 'vue';
  import { Message } from '@arco-design/web-vue';
  import type { FormInstance } from '@arco-design/web-vue';
  import { useI18n } from 'vue-i18n';
  import type { ServiceRecord } from '@/api/list';
  import PageHeader from '@/components/business/page-header.vue';
  import RealtimeQuery from '@/components/business/realtime-query.vue';
  import QualityInspection from '@/components/business/quality-inspection.vue';
  import TheService from '@/components/business/the-service.vue';
  import RulesPreset from '@/components/business/rules-preset.vue';

  // 用 button 样式的单选组替代 Tabs 做分区切换
  const activeTab = ref('content');
  const { t } = useI18n();

  // 分区切换选项交给「实时查询」组件渲染
  const tabOptions = computed(() => [
    { label: t('cardList.tab.title.content'), value: 'content' },
    { label: t('cardList.tab.title.service'), value: 'service' },
    { label: t('cardList.tab.title.preset'), value: 'preset' },
  ]);

  // 新建弹窗：三个分区各自维护一份「本地新建」的记录，不落库
  const createVisible = ref(false);
  const formRef = ref<FormInstance>();
  const form = reactive({ title: '', description: '' });
  const rules = {
    title: [{ required: true, message: t('cardList.form.titleRequired') }],
  };
  const created: Record<string, ServiceRecord[]> = reactive({
    content: [],
    service: [],
    preset: [],
  });

  // 内容质检卡片自带的三项描述，新建时给默认值
  const defaultInspectionData = () => [
    { label: '待质检数', value: '0' },
    { label: '积压时长', value: '0s' },
    { label: '待抽检数', value: '0' },
  ];

  const resetForm = () => {
    form.title = '';
    form.description = '';
    formRef.value?.clearValidate();
  };

  const handleCreate = async () => {
    const errors = await formRef.value?.validate();
    if (errors) return;

    const base = {
      id: Date.now(),
      title: form.title,
      description: form.description || t('cardList.form.emptyDescription'),
    };

    if (activeTab.value === 'service') {
      created.service.unshift({
        ...base,
        icon: 'code',
        enable: true,
        actionType: 'button',
      });
    } else if (activeTab.value === 'preset') {
      created.preset.unshift({
        ...base,
        enable: true,
        actionType: 'switch',
      });
    } else {
      created.content.unshift({
        ...base,
        name: 'quality',
        data: defaultInspectionData(),
      });
    }

    Message.success(t('cardList.create.success'));
    createVisible.value = false;
    resetForm();
  };
</script>

<script lang="ts">
  export default {
    name: 'Card',
  };
</script>

<style scoped lang="less">
  .container {
    :deep(.arco-list-content) {
      overflow-x: hidden;
    }

    :deep(.arco-card-meta-title) {
      font-size: 16px;
    }
  }
  :deep(.arco-list-col) {
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: space-between;
  }

  :deep(.arco-list-item) {
    width: 33%;
  }

  // 描述列表条目的下间距已统一到基础包 global.less，此处不再单独覆盖
  :deep(.list-wrap) {
    // min-height: 140px;
    .list-row {
      align-items: stretch;
      .list-col {
        margin-bottom: 20px;
      }
    }
    :deep(.arco-space) {
      width: 100%;
      .arco-space-item {
        &:last-child {
          flex: 1;
        }
      }
    }
  }
</style>
