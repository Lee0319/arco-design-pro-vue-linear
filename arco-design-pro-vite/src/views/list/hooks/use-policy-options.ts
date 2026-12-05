import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import type { SelectOptionData } from '@arco-design/web-vue/es/select/interface';

// 列表页共用的枚举选项：筛选组件与新建/编辑抽屉保持同一份文案与取值
export default function usePolicyOptions() {
  const { t } = useI18n();

  const contentTypeOptions = computed<SelectOptionData[]>(() => [
    {
      label: t('searchTable.form.contentType.img'),
      value: 'img',
    },
    {
      label: t('searchTable.form.contentType.horizontalVideo'),
      value: 'horizontalVideo',
    },
    {
      label: t('searchTable.form.contentType.verticalVideo'),
      value: 'verticalVideo',
    },
  ]);

  const filterTypeOptions = computed<SelectOptionData[]>(() => [
    {
      label: t('searchTable.form.filterType.artificial'),
      value: 'artificial',
    },
    {
      label: t('searchTable.form.filterType.rules'),
      value: 'rules',
    },
  ]);

  const statusOptions = computed<SelectOptionData[]>(() => [
    {
      label: t('searchTable.form.status.online'),
      value: 'online',
    },
    {
      label: t('searchTable.form.status.offline'),
      value: 'offline',
    },
  ]);

  const sourceOptions = computed<SelectOptionData[]>(() => [
    {
      label: t('searchTable.form.source.internal'),
      value: 'internal',
    },
    {
      label: t('searchTable.form.source.external'),
      value: 'external',
    },
    {
      label: t('searchTable.form.source.partner'),
      value: 'partner',
    },
  ]);

  const countRangeOptions = computed<SelectOptionData[]>(() => [
    {
      label: t('searchTable.form.countRange.small'),
      value: 'small',
    },
    {
      label: t('searchTable.form.countRange.medium'),
      value: 'medium',
    },
    {
      label: t('searchTable.form.countRange.large'),
      value: 'large',
    },
  ]);

  return {
    contentTypeOptions,
    filterTypeOptions,
    statusOptions,
    sourceOptions,
    countRangeOptions,
  };
}
