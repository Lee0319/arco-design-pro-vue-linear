/** 详情页 label / value 行数据 */
export interface InfoItem {
  label: string;
  value?: string;
  /** text：普通文本（默认）；bool：支持/不支持；speed：两个数值并列 */
  type?: 'text' | 'bool' | 'speed';
  /** bool 类型是否有该能力 */
  ok?: boolean;
  /** speed 类型的第二个数值 */
  secondary?: string;
  /** 是否展示复制按钮 */
  copyable?: boolean;
}
