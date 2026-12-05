import type { SelectOptionData } from '@arco-design/web-vue/es/select/interface';

// 列表页筛选区通用字段配置：手动查询 / 实时查询两个业务组件共用
export interface QueryFilterField {
  key: string;
  label: string;
  type: 'input' | 'select' | 'range';
  placeholder?: string;
  options?: SelectOptionData[];
  multiple?: boolean;
}

// 切换组选项：实时查询的状态切换、卡片列表的分区切换
export interface QueryTabOption {
  label: string;
  value: string;
}
