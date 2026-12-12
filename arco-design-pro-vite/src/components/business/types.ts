import type { SelectOptionData } from '@arco-design/web-vue/es/select/interface';
import type { TableColumnData } from '@arco-design/web-vue/es/table/interface';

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

// 列设置项：表格工具栏与实时查询的列设置面板共用，checked 由页面维护
export type ToolbarColumn = TableColumnData & {
  checked?: boolean | string | number;
};

// 列显示切换事件载荷：column 为当前列、index 为面板内位置
export interface ColumnTogglePayload {
  column: ToolbarColumn;
  index: number;
  checked: boolean;
}
