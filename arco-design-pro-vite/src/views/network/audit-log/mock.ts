/** 审计日志演示数据 */

export type AuditAction = 'login' | 'config' | 'policy' | 'ack' | 'delete';
export type AuditResult = 'success' | 'failure';

export interface AuditLog {
  id: string;
  time: string;
  operator: string;
  action: AuditAction;
  target: string;
  summary: string;
  result: AuditResult;
}

export const AUDIT_LOGS: AuditLog[] = [
  {
    id: 'log-01',
    time: '2026-12-29 14:20:11',
    operator: 'admin',
    action: 'config',
    target: 'sw-core-01',
    summary: '下发流表规则「核心环路负载均衡」',
    result: 'success',
  },
  {
    id: 'log-02',
    time: '2026-12-29 13:58:42',
    operator: 'admin',
    action: 'ack',
    target: 'sw-agg-01',
    summary: '认领告警「端口利用率超过 80% 阈值」',
    result: 'success',
  },
  {
    id: 'log-03',
    time: '2026-12-29 11:02:18',
    operator: 'ops-zhang',
    action: 'policy',
    target: '安全策略组',
    summary: '更新 ACL 规则「办公网段访问控制」',
    result: 'success',
  },
  {
    id: 'log-04',
    time: '2026-12-29 10:47:55',
    operator: 'admin',
    action: 'login',
    target: '控制台',
    summary: '登录网络运维平台',
    result: 'success',
  },
  {
    id: 'log-05',
    time: '2026-12-29 09:18:40',
    operator: 'ops-li',
    action: 'config',
    target: 'sw-access-02',
    summary: '下发 VLAN 隔离规则失败：设备无响应',
    result: 'failure',
  },
  {
    id: 'log-06',
    time: '2026-12-28 22:19:40',
    operator: 'admin',
    action: 'delete',
    target: 'sw-access-01',
    summary: '删除过期 ACL 条目 3 条',
    result: 'success',
  },
  {
    id: 'log-07',
    time: '2026-12-28 18:05:11',
    operator: 'ops-zhang',
    action: 'config',
    target: 'rt-edge-02',
    summary: '回滚 BGP 路由发布规则',
    result: 'success',
  },
  {
    id: 'log-08',
    time: '2026-12-28 16:48:29',
    operator: 'anonymous',
    action: 'login',
    target: '控制台',
    summary: '登录失败：密码错误',
    result: 'failure',
  },
];
