// 监控中心演示数据：指标卡与服务工作台

export interface MetricItem {
  key: string;
  value: number;
  precision: number;
  // 值后面的副数值或单位，如 "/ 18"、"%"、"/s"
  suffix: string;
  // 是否展示说明文案，文案取自语言包 modelMonitor.caption.<key>
  caption: boolean;
  // 迷你折线的采样点
  points: number[];
}

// 折线采样点：波动指标给波形，计数指标给水平线
const wave = (seed: number) =>
  Array.from({ length: 20 }, (_, index) =>
    Number(
      (0.8 + Math.sin(index / 2 + seed) * 0.35 + (index % 3) * 0.06).toFixed(2)
    )
  );

const flat = (value: number) => Array.from({ length: 20 }, () => value);

export const UPDATED_AT = '2026-11-09 22:24:20';

export const WINDOW_OPTIONS = [
  { value: '15m', label: 'modelMonitor.window.15m' },
  { value: '1h', label: 'modelMonitor.window.1h' },
  { value: '6h', label: 'modelMonitor.window.6h' },
  { value: '24h', label: 'modelMonitor.window.24h' },
  { value: '7d', label: 'modelMonitor.window.7d' },
];

export const METRICS: MetricItem[] = [
  {
    key: 'ready',
    value: 18,
    precision: 0,
    suffix: '/ 18',
    caption: true,
    points: flat(18),
  },
  {
    key: 'errorRate',
    value: 0,
    precision: 0,
    suffix: '%',
    caption: true,
    points: flat(0),
  },
  {
    key: 'rps',
    value: 1.4,
    precision: 1,
    suffix: '/ 9.8',
    caption: false,
    points: wave(0.4),
  },
  {
    key: 'token',
    value: 2820.9,
    precision: 1,
    suffix: '/ 448.9',
    caption: true,
    points: wave(2.1),
  },
  {
    key: 'ttft',
    value: 2.4,
    precision: 1,
    suffix: '/ 2.5 s',
    caption: true,
    points: wave(3.6),
  },
  {
    key: 'tpot',
    value: 48.8,
    precision: 1,
    suffix: '/ 49.2 ms',
    caption: true,
    points: flat(48.8),
  },
  {
    key: 'queue',
    value: 0,
    precision: 0,
    suffix: '',
    caption: false,
    points: flat(0),
  },
  {
    key: 'preempt',
    value: 0,
    precision: 0,
    suffix: '/s',
    caption: false,
    points: flat(0),
  },
];

export interface ServiceRow {
  key: string;
  // 服务名
  name: string;
  // 运行时信息：推理框架 · 并行度 · 节点
  runtime: string;
  status: 'running' | 'error';
  health: 'healthy' | 'warning';
  // 健康检查耗时（ms）
  latency: number;
  // 副本：就绪 / 期望
  readyReplicas: number;
  totalReplicas: number;
  reqPerSec: number;
  // TTFT p95（ms）
  ttftP95: number;
  running: number;
  waiting: number;
  // KV Cache 使用率，0-1
  kvCache: number;
}

export const SERVICES: ServiceRow[] = [
  {
    key: 'qwen3-32b',
    name: 'qwen3-32b',
    runtime: 'vllm · TP2 · gpu-h100-01',
    status: 'running',
    health: 'healthy',
    latency: 402,
    readyReplicas: 3,
    totalReplicas: 3,
    reqPerSec: 0.4,
    ttftP95: 975,
    running: 2.9,
    waiting: 0,
    kvCache: 0.36,
  },
  {
    key: 'qwen3-32b-ascend',
    name: 'qwen3-32b-ascend',
    runtime: 'sglang · TP2 · npu-910b-01',
    status: 'running',
    health: 'healthy',
    latency: 1200,
    readyReplicas: 2,
    totalReplicas: 2,
    reqPerSec: 0.1,
    ttftP95: 2400,
    running: 1,
    waiting: 0,
    kvCache: 0.34,
  },
  {
    key: 'qwen3-32b-rag',
    name: 'qwen3-32b-rag',
    runtime: 'vllm · TP2 · gpu-a100-01',
    status: 'running',
    health: 'healthy',
    latency: 503,
    readyReplicas: 2,
    totalReplicas: 2,
    reqPerSec: 0.2,
    ttftP95: 2200,
    running: 1.6,
    waiting: 0,
    kvCache: 0.36,
  },
  {
    key: 'qwen3-8b-chat',
    name: 'qwen3-8b-chat',
    runtime: 'vllm · TP1 · gpu-a100-01',
    status: 'running',
    health: 'healthy',
    latency: 544,
    readyReplicas: 1,
    totalReplicas: 1,
    reqPerSec: 0.2,
    ttftP95: 612.5,
    running: 1,
    waiting: 0,
    kvCache: 0.37,
  },
  {
    key: 'qwen3-8b-service',
    name: 'qwen3-8b-service',
    runtime: 'vllm · TP1 · gpu-4090-01',
    status: 'running',
    health: 'healthy',
    latency: 399,
    readyReplicas: 4,
    totalReplicas: 4,
    reqPerSec: 0.3,
    ttftP95: 950,
    running: 1.2,
    waiting: 0,
    kvCache: 0.34,
  },
  {
    key: 'qwen3.8-27b',
    name: 'qwen3.8-27b',
    runtime: 'vllm · TP2 · ppu-zw810e-02、ppu-zw810e-03',
    status: 'running',
    health: 'healthy',
    latency: 610,
    readyReplicas: 6,
    totalReplicas: 6,
    reqPerSec: 0.2,
    ttftP95: 2400,
    running: 2.4,
    waiting: 0,
    kvCache: 0.34,
  },
];
