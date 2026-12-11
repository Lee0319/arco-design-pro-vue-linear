export interface Vendor {
  name: string;
  model: string;
  count: number;
  vram: number;
}

export const HARDWARE = {
  brands: 3,
  models: 5,
  nodes: 6,
  nodeStatus: { online: 6, connecting: 0, offline: 0 },
  gpu: 44,
  vram: 3421,
  vendors: [
    {
      name: 'T-HEAD',
      model: 'PPU-ZW810E',
      count: 16,
      vram: 1536,
    },
    {
      name: 'NVIDIA',
      model: 'A100-SXM4-80GB、H100 80GB HBM3 等 1 种',
      count: 20,
      vram: 1373,
    },
    {
      name: 'Ascend',
      model: '910B3',
      count: 8,
      vram: 512,
    },
  ] as Vendor[],
};

export const USAGE = {
  alloc: { percent: 73, used: 32, total: 44 },
  util: { percent: 38 },
  vram: { percent: 56, used: 1916, total: 3421 },
  monitor: { temp: 61, power: 8.86, yieldCount: 0 },
};

export const INFERENCE = {
  total: 6,
  running: 6,
  starting: 0,
  ready: 18,
  readyTotal: 18,
  pending: 0,
  sleeping: 0,
};

export const TOKENS = {
  total: 3.15,
  input: 2.74,
  output: 4068.96,
  requests: 115488,
  unreported: 308,
  // 24 根柱子，每根代表 1 小时
  series: [
    62, 58, 66, 71, 64, 59, 68, 74, 81, 92, 118, 176, 96, 42, 16, 68, 82, 88,
    84, 79, 61, 22, 34, 12,
  ],
};

export const TASKS = [
  { key: 'batch', icon: 'icon-layers', count: 3 },
  { key: 'evaluation', icon: 'icon-experiment', count: 1 },
];

export const QUALITY = {
  rps: 1.4,
  sessions: 10,
  errorRate: 0,
  ttft: 2.4,
  queue: 0,
};
