<template>
  <div class="container">
    <a-card class="general-card detail-card" :bordered="false">
      <page-header :title="$t('networkPlaza.detailTitle')" />

      <template v-if="detail">
        <div class="hero">
          <span class="hero-icon" :style="{ backgroundColor: detail.color }">
            {{ detail.initial }}
          </span>
          <div class="hero-main">
            <h2 class="hero-name">{{ detail.name }}</h2>
            <div class="hero-meta">
              <a-tag
                v-for="tag in detail.capabilities"
                :key="tag"
                size="small"
                class="hero-tag"
              >
                {{ tag }}
              </a-tag>
              <span class="hero-meta-text">{{ metaText }}</span>
            </div>
            <div class="hero-desc">{{ detail.description }}</div>
          </div>
          <a-space class="hero-actions">
            <a-button type="secondary">
              {{ $t('networkPlaza.action.onlineService') }}
            </a-button>
            <a-button type="secondary">
              {{ $t('networkPlaza.action.evaluateTask') }}
            </a-button>
            <a-button type="primary">
              {{ $t('networkPlaza.action.trainTask') }}
            </a-button>
          </a-space>
        </div>

        <section class="detail-section">
          <h3 class="section-title">{{
            $t('networkPlaza.section.capability')
          }}</h3>
          <info-list :items="capabilityItems" />
        </section>

        <section class="detail-section">
          <h3 class="section-title">{{ $t('networkPlaza.section.limit') }}</h3>
          <info-list :items="limitItems" />
        </section>

        <section class="detail-section">
          <h3 class="section-title">
            {{ $t('networkPlaza.section.introduction') }}
          </h3>
          <p v-for="(text, idx) in detail.intro" :key="idx" class="intro-text">
            {{ text }}
          </p>
        </section>
      </template>
      <a-empty v-else :description="$t('networkPlaza.notFound')" />
    </a-card>
  </div>
</template>

<script lang="ts" setup>
  import { computed } from 'vue';
  import { useRoute } from 'vue-router';
  import PageHeader from '@/components/business/page-header.vue';
  import InfoList from '../components/info-list.vue';
  import type { InfoItem } from '../types';
  import { getModelDetail } from '../mock';

  const route = useRoute();

  const detail = computed(() => getModelDetail(String(route.params.id || '')));

  // 名称下方的一行说明：@来源 · 版本数 · 模型ID
  const metaText = computed(() => {
    if (!detail.value) return '';
    return `@${detail.value.provider} · ${detail.value.versionCount}个版本 · 模型ID: ${detail.value.modelId}`;
  });

  const capabilityItems = computed<InfoItem[]>(() => {
    if (!detail.value) return [];
    const { api, features } = detail.value;
    return [
      { label: '接口类型', value: api.interfaceType },
      { label: '接入点ID', value: api.endpointId, copyable: true },
      { label: '输入类型', value: api.inputType },
      { label: '输出类型', value: api.outputType },
      ...features.map((item) => ({
        label: item.label,
        type: 'bool' as const,
        ok: item.supported,
      })),
    ];
  });

  const limitItems = computed<InfoItem[]>(() => {
    if (!detail.value) return [];
    const { limits } = detail.value;
    return [
      { label: '输入长度', value: limits.inputLength },
      { label: '输出长度', value: limits.outputLength },
      {
        label: '服务速度限制',
        type: 'speed',
        value: limits.rpm,
        secondary: limits.tpm,
      },
    ];
  });
</script>

<style scoped lang="less">
  .container {
    display: flex;
    flex-direction: column;
    height: 100%;
    overflow-y: auto;
  }

  .hero {
    display: flex;
    align-items: flex-start;
    margin: 20px 0 0;
  }

  .hero-icon {
    display: inline-flex;
    flex: none;
    align-items: center;
    justify-content: center;
    width: 60px;
    height: 60px;
    color: var(--color-white);
    font-weight: 600;
    font-size: 22px;
    border-radius: 12px;
  }

  .hero-main {
    flex: 1;
    min-width: 0;
    margin-left: 16px;
  }

  .hero-name {
    margin: 0;
    color: var(--color-text-1);
    font-weight: 600;
    font-size: 20px;
    line-height: 28px;
  }

  .hero-meta {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    align-items: center;
    margin-top: 10px;
  }

  // 与模型卡片能力标签保持一致；带 .arco-tag-checked 以压过暗色默认白字
  .hero-tag.arco-tag-checked {
    padding: 1px 4px;
    color: rgb(var(--primary-6));
    background-color: rgba(var(--primary-6), 0.1);
    border: 0;
    border-radius: 4px;
  }

  .hero-meta-text {
    color: var(--color-text-3);
    font-size: 12px;
  }

  .hero-desc {
    margin-top: 12px;
    color: var(--color-text-2);
    font-size: 14px;
    line-height: 22px;
  }

  .hero-actions {
    flex: none;
    margin-left: 24px;
  }

  .detail-section {
    margin: 40px 0 0;
  }

  .section-title {
    margin: 0 0 4px;
    color: var(--color-text-1);
    font-weight: 600;
    font-size: 16px;
    line-height: 24px;
  }

  .intro-text {
    margin: 12px 0 0;
    color: var(--color-text-2);
    font-size: 14px;
    line-height: 24px;
  }
</style>
