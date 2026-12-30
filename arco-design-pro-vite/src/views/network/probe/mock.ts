/** 主动探测演示数据：指标卡 + 探测目标列表 */

export type ProbeType = 'ping' | 'tcp' | 'http' | 'traceroute';
export type ProbeStatus = 'normal' | 'abnormal' | 'timeout';

export interface ProbeMetric {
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

export const PROBE_METRICS: ProbeMetric[] = [
  {
    key: 'latency',
    value: 3.6,
    precision: 1,
    suffix: 'ms',
    points: wave(0.6, 3.6, 0.7),
  },
  { key: 'tasks', value: 12, precision: 0, suffix: '', points: flat(12) },
  {
    key: 'abnormal',
    value: 2,
    precision: 0,
    suffix: '',
    points: wave(1.8, 2, 0.6),
  },
  {
    key: 'loss',
    value: 0.4,
    precision: 2,
    suffix: '%',
    points: wave(2.7, 0.4, 0.2),
  },
];

export interface ProbeTarget {
  id: string;
  target: string;
  type: ProbeType;
  latency: number;
  loss: number;
  status: ProbeStatus;
  lastCheck: string;
}

export const PROBE_TARGETS: ProbeTarget[] = [
  {
    id: 'probe-01',
    target: 'sw-core-01',
    type: 'ping',
    latency: 1.2,
    loss: 0,
    status: 'normal',
    lastCheck: '2026-12-29 14:32:05',
  },
  {
    id: 'probe-02',
    target: 'rt-edge-01',
    type: 'tcp',
    latency: 2.8,
    loss: 0,
    status: 'normal',
    lastCheck: '2026-12-29 14:31:58',
  },
  {
    id: 'probe-03',
    target: '10.1.2.10 管理口',
    type: 'http',
    latency: 5.4,
    loss: 0,
    status: 'normal',
    lastCheck: '2026-12-29 14:31:51',
  },
  {
    id: 'probe-04',
    target: 'sw-access-02',
    type: 'ping',
    latency: 0,
    loss: 100,
    status: 'timeout',
    lastCheck: '2026-12-29 09:14:37',
  },
  {
    id: 'probe-05',
    target: 'rt-edge-02',
    type: 'traceroute',
    latency: 8.9,
    loss: 2.1,
    status: 'abnormal',
    lastCheck: '2026-12-29 13:58:20',
  },
  {
    id: 'probe-06',
    target: 'ctrl-standby-02',
    type: 'tcp',
    latency: 3.1,
    loss: 0,
    status: 'normal',
    lastCheck: '2026-12-29 14:31:44',
  },
  {
    id: 'probe-07',
    target: 'sw-agg-02',
    type: 'ping',
    latency: 4.6,
    loss: 0.8,
    status: 'abnormal',
    lastCheck: '2026-12-29 14:30:12',
  },
];
