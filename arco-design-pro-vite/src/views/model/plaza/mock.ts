export interface ModelItem {
  id: string;
  name: string;
  /** 图标底色 */
  color: string;
  /** 图标上的字母 */
  initial: string;
  hot?: boolean;
  capabilities: string[];
  description: string;
  provider: string;
  updatedAt: string;
  versionCount: number;
  /** 部署状态，用于顶部筛选 */
  status: 'normal' | 'abnormal' | 'undeployed';
}

export const MODEL_LIST: ModelItem[] = [
  {
    id: 'deepseek-v4-pro',
    name: 'Deepseek-V4-Pro',
    color: '#165DFF',
    initial: 'D',
    hot: true,
    capabilities: ['深度推理', '文本生成'],
    description:
      'DeepSeek-V4 拥有百万字超长上下文，在 Agent 能力、世界知识和推理性能上均实现国内与开源领域的领先。',
    provider: '深度求索',
    updatedAt: '2026-09-10',
    versionCount: 3,
    status: 'normal',
  },
  {
    id: 'deepseek-v4-1-flash',
    name: 'Deepseek-V4.1-Flash',
    color: '#165DFF',
    initial: 'D',
    hot: true,
    capabilities: ['深度推理', '视觉理解'],
    description:
      'Deepseek 全新模型结构系列中的最小尺寸的模型，具备原生多模态视觉理解能力。能力上限更高、推理更快。',
    provider: '深度求索',
    updatedAt: '2026-09-10',
    versionCount: 3,
    status: 'normal',
  },
  {
    id: 'deepseek-v4-flash',
    name: 'Deepseek-V4-Flash',
    color: '#165DFF',
    initial: 'D',
    hot: true,
    capabilities: ['深度推理', '文本生成'],
    description:
      'DeepSeek-V4 拥有百万字超长上下文，在 Agent 能力、世界知识和推理性能上均实现国内与开源领域的领先。',
    provider: '深度求索',
    updatedAt: '2026-09-10',
    versionCount: 3,
    status: 'normal',
  },
  {
    id: 'ernie-5-1',
    name: 'ERNIE 5.1',
    color: '#2B5AED',
    initial: 'E',
    hot: true,
    capabilities: ['深度推理', '文本生成'],
    description:
      'ERNIE 5.1是文心系列最新模型，基础能力全面升级在智能体、知识、推理、深度搜索等方面均有显著提升。',
    provider: '百度',
    updatedAt: '2026-09-10',
    versionCount: 3,
    status: 'normal',
  },
  {
    id: 'ernie-5-0',
    name: 'ERNIE 5.0',
    color: '#2B5AED',
    initial: 'E',
    hot: true,
    capabilities: ['深度推理', '视觉理解'],
    description:
      'ERNIE 5.1是文心系列最新模型，基础能力全面升级在智能体、知识、推理、深度搜索等方面均有显著提升。',
    provider: '百度',
    updatedAt: '2026-09-10',
    versionCount: 3,
    status: 'abnormal',
  },
  {
    id: 'ernie-x1-1',
    name: 'ERNIE X1.1',
    color: '#2B5AED',
    initial: 'E',
    hot: true,
    capabilities: ['深度推理', '联网搜索'],
    description:
      'ERNIE 5.1是文心系列最新模型，基础能力全面升级在智能体、知识、推理、深度搜索等方面均有显著提升。',
    provider: '百度',
    updatedAt: '2026-09-10',
    versionCount: 3,
    status: 'normal',
  },
  {
    id: 'qwen3-5-397b-a17b',
    name: 'Qwen3.5-397B-A17B',
    color: '#6E4AFF',
    initial: 'Q',
    hot: true,
    capabilities: ['视觉理解', '文本生成'],
    description:
      'Qwen3.5系列397B-A17B原生视觉语言模型，基于混合架构设计，融合了线性注意力机制与稀疏混合专家。',
    provider: '阿里云',
    updatedAt: '2026-09-10',
    versionCount: 3,
    status: 'normal',
  },
  {
    id: 'qwen3-5-122b-a10b',
    name: 'Qwen3.5-122B-A10B',
    color: '#6E4AFF',
    initial: 'Q',
    hot: true,
    capabilities: ['视觉理解', '文本生成'],
    description:
      'Qwen3.5系列122B-A10B原生视觉语言模型，基于混合架构设计，融合了线性注意力机制与稀疏混合专家。',
    provider: '阿里云',
    updatedAt: '2026-09-10',
    versionCount: 3,
    status: 'normal',
  },
  {
    id: 'qwen3-5-35b-a3b',
    name: 'Qwen3.5-35B-A3B',
    color: '#6E4AFF',
    initial: 'Q',
    hot: true,
    capabilities: ['视觉理解', '文本生成'],
    description:
      'Qwen3.5系列35B-A3B原生视觉语言模型，基于混合架构设计，融合了线性注意力机制与稀疏混合专家。',
    provider: '阿里云',
    updatedAt: '2026-09-10',
    versionCount: 3,
    status: 'undeployed',
  },
];

/** 能力清单：文字说明 + 是否支持 */
export interface ModelFeature {
  label: string;
  supported: boolean;
}

export interface ModelDetail extends ModelItem {
  modelId: string;
  intro: string[];
  api: {
    interfaceType: string;
    endpointId: string;
    inputType: string;
    outputType: string;
  };
  features: ModelFeature[];
  limits: {
    inputLength: string;
    outputLength: string;
    rpm: string;
    tpm: string;
  };
}

/** 支持/不支持的能力项，各模型按自身能力微调 */
const DEFAULT_FEATURES = (model: ModelItem): ModelFeature[] => [
  { label: 'Function Call', supported: true },
  { label: '前缀续写', supported: true },
  { label: '结构化输出', supported: true },
  { label: 'FIM补全', supported: model.name.startsWith('Deepseek') },
  { label: '联网搜索', supported: model.capabilities.includes('联网搜索') },
];

const INTRO_TAIL = [
  'Agent 能力大幅提高：相比前代模型，在 Agentic Coding 评测中已达到当前开源模型最佳水平，并在其他 Agent 相关评测中同样表现优异。据评测反馈使用体验优于同类闭源模型，交付质量接近主流闭源模型非思考模式，但仍与思考模式存在一定差距。',
  '丰富的世界知识：在世界知识测评中大幅领先其他开源模型，仅稍逊于顶尖闭源模型；在数学、代码、写作等通用能力上同样保持领先水平。',
];

export function getModelDetail(id: string): ModelDetail | undefined {
  const model = MODEL_LIST.find((item) => item.id === id);
  if (!model) return undefined;

  return {
    ...model,
    modelId: `am-${model.id.replace(/-/g, '').slice(0, 12)}`,
    intro: [model.description, ...INTRO_TAIL],
    api: {
      interfaceType: '/v2/chat/completions',
      endpointId: `${model.id}-0813`,
      inputType: '文字',
      outputType: '文字',
    },
    features: DEFAULT_FEATURES(model),
    limits: {
      inputLength: '1024K',
      outputLength: '384K',
      rpm: '60 RPM',
      tpm: '1000000 TPM',
    },
  };
}
