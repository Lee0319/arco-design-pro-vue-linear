<template>
  <div class="container">
    <!-- 这里只有一个 span=24 的列，gutter 只会给行加 -10px 负边距，
         在无内边距的 .container 里会撑出 10px 横向溢出并触发横向滚动条 -->
    <a-row align="stretch">
      <a-col :span="24">
        <a-card class="general-card" :title="$t('menu.list.cardList')">
          <!-- 搜索框在左、分区切换在右，两者间距 12px -->
          <div class="toolbar">
            <a-input-search
              :placeholder="$t('cardList.searchInput.placeholder')"
              class="toolbar-search"
            />
            <a-radio-group v-model="activeTab" type="button" class="tab-switch">
              <a-radio value="content">
                {{ $t('cardList.tab.title.content') }}
              </a-radio>
              <a-radio value="service">
                {{ $t('cardList.tab.title.service') }}
              </a-radio>
              <a-radio value="preset">
                {{ $t('cardList.tab.title.preset') }}
              </a-radio>
            </a-radio-group>
            <!-- margin-left: auto 把新建按钮顶到行尾 -->
            <a-button
              type="primary"
              class="toolbar-create"
              @click="createVisible = true"
            >
              <template #icon>
                <icon-plus />
              </template>
              {{ $t('cardList.create') }}
            </a-button>
          </div>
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
  import { reactive, ref } from 'vue';
  import { Message } from '@arco-design/web-vue';
  import type { FormInstance } from '@arco-design/web-vue';
  import { useI18n } from 'vue-i18n';
  import type { ServiceRecord } from '@/api/list';
  import QualityInspection from './components/quality-inspection.vue';
  import TheService from './components/the-service.vue';
  import RulesPreset from './components/rules-preset.vue';

  // 用 button 样式的单选组替代 Tabs 做分区切换
  const activeTab = ref('content');
  const { t } = useI18n();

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

  // 搜索框在左、切换器在右，间距 12px
  .toolbar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 12px;
    margin-bottom: 20px;
  }

  .toolbar-search {
    flex: 0 0 316px;
    width: 316px;
  }

  // 新建按钮贴住行尾，前面的元素自然左对齐
  .toolbar-create {
    margin-left: auto;
  }

  .tab-switch {
    margin-bottom: 0;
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
