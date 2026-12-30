/** 流量统计演示数据：指标卡 + 链路 TopN */

export interface TrafficMetric {
  key: string;
  value: number;
  precision: number;
  suffix: string;
  points: number[];
}

const wave = (seed: number, base: number, amp: number) =>
  Array.from({ length: 20 }, (_, index) =>
    Number(
      (
        base +
        Math.sin(index / 2 + seed) * amp +
        (index % 3) * amp * 0.2
      ).toFixed(2)
    )
  );

const flat = (value: number) => Array.from({ length: 20 }, () => value);

export const METRICS: TrafficMetric[] = [
  {
    key: 'throughput',
    value: 4.82,
    precision: 2,
    suffix: 'Gbps',
    points: wave(0.4, 4.8, 0.6),
  },
  {
    key: 'ingress',
    value: 2.31,
    precision: 2,
    suffix: 'Gbps',
    points: wave(1.2, 2.3, 0.4),
  },
  {
    key: 'egress',
    value: 2.51,
    precision: 2,
    suffix: 'Gbps',
    points: wave(2.1, 2.5, 0.4),
  },
  {
    key: 'connections',
    value: 12860,
    precision: 0,
    suffix: '',
    points: wave(3.3, 12800, 1200),
  },
  {
    key: 'latency',
    value: 3.6,
    precision: 1,
    suffix: 'ms',
    points: wave(4.4, 3.6, 0.8),
  },
  {
    key: 'loss',
    value: 0,
    precision: 2,
    suffix: '%',
    points: flat(0),
  },
];

export interface TopLink {
  id: string;
  link: string;
  src: string;
  dst: string;
  /** 入向 Mbps */
  ingress: number;
  /** 出向 Mbps */
  egress: number;
  /** 链路利用率 0-100 */
  utilization: number;
}

export const TOP_LINKS: TopLink[] = [
  {
    id: 'link-1',
    link: 'core-01 ↔ agg-01',
    src: 'sw-core-01',
    dst: 'sw-agg-01',
    ingress: 642,
    egress: 718,
    utilization: 68,
  },
  {
    id: 'link-2',
    link: 'core-02 ↔ agg-02',
    src: 'sw-core-02',
    dst: 'sw-agg-02',
    ingress: 596,
    egress: 554,
    utilization: 58,
  },
  {
    id: 'link-3',
    link: 'agg-01 ↔ access-01',
    src: 'sw-agg-01',
    dst: 'sw-access-01',
    ingress: 388,
    egress: 276,
    utilization: 42,
  },
  {
    id: 'link-4',
    link: 'edge-01 ↔ core-01',
    src: 'rt-edge-01',
    dst: 'sw-core-01',
    ingress: 241,
    egress: 309,
    utilization: 36,
  },
  {
    id: 'link-5',
    link: 'edge-02 ↔ core-02',
    src: 'rt-edge-02',
    dst: 'sw-core-02',
    ingress: 196,
    egress: 182,
    utilization: 28,
  },
];
