/** 策略调优演示数据 */

export type PolicyType = 'qos' | 'security' | 'route' | 'lb';
export type PolicyStatus = 'enabled' | 'disabled';

export interface PolicyItem {
  id: string;
  name: string;
  type: PolicyType;
  match: string;
  priority: number;
  status: PolicyStatus;
  hitCount: number;
  lastHit: string;
}

export const POLICY_LIST: PolicyItem[] = [
  {
    id: 'policy-01',
    name: '核心业务带宽保障',
    type: 'qos',
    match: '业务网段 10.1.1.0/24 → 优先级 EF',
    priority: 10,
    status: 'enabled',
    hitCount: 18234,
    lastHit: '2026-12-29 14:30:11',
  },
  {
    id: 'policy-02',
    name: '管理面访问白名单',
    type: 'security',
    match: '仅运维网段可访问设备管理口',
    priority: 20,
    status: 'enabled',
    hitCount: 967,
    lastHit: '2026-12-29 13:58:42',
  },
  {
    id: 'policy-03',
    name: '静态路由备份策略',
    type: 'route',
    match: '默认路由 → 双出口优先级备份',
    priority: 30,
    status: 'enabled',
    hitCount: 42,
    lastHit: '2026-12-29 11:20:05',
  },
  {
    id: 'policy-04',
    name: '视频流负载分担',
    type: 'lb',
    match: 'RTSP 流量 → 按五元组 hash 分担',
    priority: 40,
    status: 'disabled',
    hitCount: 0,
    lastHit: '2026-12-27 18:00:00',
  },
  {
    id: 'policy-05',
    name: '物联网接入隔离',
    type: 'security',
    match: 'VLAN 20 → 禁止访问办公网段',
    priority: 50,
    status: 'disabled',
    hitCount: 0,
    lastHit: '2026-12-26 09:12:33',
  },
];
