/** 控制器集群演示数据：指标卡 + 节点列表 */

export type ControllerRole = 'master' | 'standby';
export type ControllerStatus = 'online' | 'standby' | 'offline';

export interface ControllerMetric {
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

export const CONTROLLER_METRICS: ControllerMetric[] = [
  { key: 'total', value: 3, precision: 0, suffix: '', points: flat(3) },
  { key: 'online', value: 2, precision: 0, suffix: '', points: flat(2) },
  {
    key: 'managed',
    value: 10,
    precision: 0,
    suffix: '',
    points: wave(1.1, 10, 1),
  },
  {
    key: 'connections',
    value: 9,
    precision: 0,
    suffix: '',
    points: wave(2.2, 9, 1.2),
  },
];

export interface ControllerNode {
  id: string;
  name: string;
  role: ControllerRole;
  ip: string;
  status: ControllerStatus;
  utilization: number;
  heartbeat: string;
}

export const CONTROLLER_NODES: ControllerNode[] = [
  {
    id: 'ctrl-01',
    name: 'ctrl-master-01',
    role: 'master',
    ip: '10.2.0.10',
    status: 'online',
    utilization: 42,
    heartbeat: '2026-12-29 14:32:05',
  },
  {
    id: 'ctrl-02',
    name: 'ctrl-standby-02',
    role: 'standby',
    ip: '10.2.0.11',
    status: 'standby',
    utilization: 16,
    heartbeat: '2026-12-29 14:31:58',
  },
  {
    id: 'ctrl-03',
    name: 'ctrl-standby-03',
    role: 'standby',
    ip: '10.2.0.12',
    status: 'offline',
    utilization: 0,
    heartbeat: '2026-12-29 09:14:37',
  },
];
