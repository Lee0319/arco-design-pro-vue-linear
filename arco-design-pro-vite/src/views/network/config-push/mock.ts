/** 配置下发演示数据：流表 / ACL 规则与下发状态 */

export type PushRuleType = 'flow' | 'acl';
export type PushStatus = 'pushed' | 'pending' | 'failed' | 'rolled_back';

export interface PushRule {
  id: string;
  name: string;
  type: PushRuleType;
  target: string;
  match: string;
  status: PushStatus;
  lastPush: string;
}

export const PUSH_RULES: PushRule[] = [
  {
    id: 'rule-01',
    name: '核心环路负载均衡',
    type: 'flow',
    target: 'sw-core-01 / sw-core-02',
    match: 'tcp dstport 443 → ECMP 哈希',
    status: 'pushed',
    lastPush: '2026-12-29 13:20:11',
  },
  {
    id: 'rule-02',
    name: '办公网段访问控制',
    type: 'acl',
    target: 'sw-access-01',
    match: '10.1.2.0/24 → deny 22 端口',
    status: 'pushed',
    lastPush: '2026-12-29 11:42:56',
  },
  {
    id: 'rule-03',
    name: '物联网 VLAN 隔离',
    type: 'acl',
    target: 'sw-access-02',
    match: 'vlan 20 → 仅允许网关通信',
    status: 'failed',
    lastPush: '2026-12-29 09:18:40',
  },
  {
    id: 'rule-04',
    name: '边缘出口 NAT 规则',
    type: 'flow',
    target: 'rt-edge-01',
    match: 'source 10.1.3.0/24 → NAT 出口',
    status: 'pending',
    lastPush: '—',
  },
  {
    id: 'rule-05',
    name: '数据库只读策略',
    type: 'acl',
    target: 'sw-agg-01',
    match: 'db-server → permit 5432 只读',
    status: 'pending',
    lastPush: '—',
  },
  {
    id: 'rule-06',
    name: '视频流量限速',
    type: 'flow',
    target: 'sw-agg-02',
    match: 'udp dstport 554 → 限速 200Mbps',
    status: 'rolled_back',
    lastPush: '2026-12-28 20:07:19',
  },
  {
    id: 'rule-07',
    name: '路由器 BGP 路由发布',
    type: 'flow',
    target: 'rt-edge-02',
    match: 'prefix 172.16.0.0/16 → 发布至邻居',
    status: 'pushed',
    lastPush: '2026-12-28 18:31:02',
  },
];
