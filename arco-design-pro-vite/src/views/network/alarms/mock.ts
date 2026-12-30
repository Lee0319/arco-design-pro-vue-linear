/** 告警中心演示数据 */

export type AlarmLevel = 'critical' | 'major' | 'minor';
export type AlarmStatus = 'active' | 'acknowledged' | 'resolved';

export interface AlarmItem {
  id: string;
  level: AlarmLevel;
  title: string;
  device: string;
  source: string;
  time: string;
  status: AlarmStatus;
  assignee: string;
}

export const ALARM_LIST: AlarmItem[] = [
  {
    id: 'alarm-01',
    level: 'critical',
    title: '链路中断：sw-access-02 上联端口 Down',
    device: 'sw-access-02',
    source: '端口监控',
    time: '2026-12-29 09:14:37',
    status: 'active',
    assignee: '—',
  },
  {
    id: 'alarm-02',
    level: 'major',
    title: '端口利用率超过 80% 阈值',
    device: 'sw-agg-01',
    source: '流量采集',
    time: '2026-12-29 11:02:18',
    status: 'active',
    assignee: '—',
  },
  {
    id: 'alarm-03',
    level: 'major',
    title: '控制器备节点心跳延迟升高',
    device: 'ctrl-standby-02',
    source: '集群监控',
    time: '2026-12-29 10:47:55',
    status: 'acknowledged',
    assignee: 'admin',
  },
  {
    id: 'alarm-04',
    level: 'minor',
    title: '路由表规模接近容量上限',
    device: 'rt-edge-01',
    source: '设备巡检',
    time: '2026-12-29 08:36:02',
    status: 'acknowledged',
    assignee: 'admin',
  },
  {
    id: 'alarm-05',
    level: 'minor',
    title: '配置漂移：设备本地配置与控制器下发不一致',
    device: 'sw-access-01',
    source: '配置审计',
    time: '2026-12-28 22:19:40',
    status: 'resolved',
    assignee: 'admin',
  },
  {
    id: 'alarm-06',
    level: 'major',
    title: 'BGP 邻居会话重置',
    device: 'rt-edge-02',
    source: '协议监控',
    time: '2026-12-28 18:05:11',
    status: 'resolved',
    assignee: 'admin',
  },
  {
    id: 'alarm-07',
    level: 'minor',
    title: '端口错包率异常',
    device: 'sw-core-02',
    source: '流量采集',
    time: '2026-12-28 16:48:29',
    status: 'resolved',
    assignee: '—',
  },
];
