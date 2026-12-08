<template>
  <div class="container container-fill">
    <a-card class="general-card">
      <page-header :title="$t(titleKey)" :show-back="false" />
    </a-card>
  </div>
</template>

<script lang="ts" setup>
  import { computed } from 'vue';
  import { useRoute } from 'vue-router';
  import PageHeader from '@/components/business/page-header.vue';

  const route = useRoute();
  const titleKey = computed(() => String(route.meta.locale || ''));
</script>

<script lang="ts">
  export default {
    name: 'ModelPlaceholder',
  };
</script>
