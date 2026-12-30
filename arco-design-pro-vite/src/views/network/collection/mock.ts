/** 数据采集任务演示数据 */

export type CollectProtocol = 'snmp' | 'netflow' | 'telemetry' | 'cli';
export type CollectStatus = 'running' | 'stopped' | 'error';

export interface CollectTask {
  id: string;
  name: string;
  target: string;
  protocol: CollectProtocol;
  interval: string;
  lastRun: string;
  status: CollectStatus;
}

export const COLLECT_TASKS: CollectTask[] = [
  {
    id: 'task-01',
    name: '设备状态轮询',
    target: '全部控制器 / 交换机 / 路由器',
    protocol: 'snmp',
    interval: '30 秒',
    lastRun: '2026-12-29 14:32:05',
    status: 'running',
  },
  {
    id: 'task-02',
    name: '链路流量采集',
    target: '核心 / 汇聚链路',
    protocol: 'netflow',
    interval: '10 秒',
    lastRun: '2026-12-29 14:31:58',
    status: 'running',
  },
  {
    id: 'task-03',
    name: '控制器遥测上报',
    target: 'ctrl-master-01 / ctrl-standby-02',
    protocol: 'telemetry',
    interval: '5 秒',
    lastRun: '2026-12-29 14:32:01',
    status: 'running',
  },
  {
    id: 'task-04',
    name: '配置备份巡检',
    target: '全部网络设备',
    protocol: 'cli',
    interval: '1 小时',
    lastRun: '2026-12-29 09:00:12',
    status: 'running',
  },
  {
    id: 'task-05',
    name: '接入端口流量统计',
    target: 'sw-access-01 / sw-access-02',
    protocol: 'netflow',
    interval: '30 秒',
    lastRun: '2026-12-29 08:14:37',
    status: 'error',
  },
  {
    id: 'task-06',
    name: '历史告警归档',
    target: '告警中心',
    protocol: 'cli',
    interval: '每天 02:00',
    lastRun: '2026-12-28 02:00:00',
    status: 'stopped',
  },
];
