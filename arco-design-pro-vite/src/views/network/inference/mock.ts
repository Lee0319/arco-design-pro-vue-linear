/** 在线推理页面的前端 mock 数据，接口接入前先撑起列表形态 */

export interface PresetServiceItem {
  id: string;
  /** 模型服务名称 */
  service: string;
  /** Model ID */
  modelId: string;
  /** 接入点 ID */
  endpoint: string;
  billing: string;
  project: string;
  createdAt: string;
}

export interface CustomServiceItem {
  id: string;
  /** 接入点名称 */
  endpointName: string;
  /** 接入点 ID */
  endpoint: string;
  /** 模型服务名称 */
  service: string;
  status: 'normal' | 'abnormal';
  billing: string;
  project: string;
  createdAt: string;
  creator: string;
}

const BILLING = '按Token收费';
const PROJECT = 'default';
const CREATED_AT = '2025-09-24 13:23:45';

const createRows = <T>(factory: (index: number) => T, total = 9): T[] =>
  Array.from({ length: total }, (_, index) => factory(index));

export const PRESET_SERVICE_LIST: PresetServiceItem[] = createRows((index) => ({
  id: `preset-${index}`,
  service: 'Doubao-Seed-2.0-pro',
  modelId: `Doubao-Seed-2.0-pro-2602${15 + index}`,
  endpoint: `ep-m-2026071412405${index % 10}-g9mhn`,
  billing: BILLING,
  project: PROJECT,
  createdAt: CREATED_AT,
}));

export const CUSTOM_SERVICE_LIST: CustomServiceItem[] = createRows((index) => ({
  id: `custom-${index}`,
  endpointName: 'XXXXXXXX接入点',
  endpoint: `ep-m-2026071412405${index % 10}-g9mhn`,
  service: 'Doubao-Seed-Evolving',
  status: 'normal',
  billing: BILLING,
  project: PROJECT,
  createdAt: CREATED_AT,
  creator: 'admin',
}));
