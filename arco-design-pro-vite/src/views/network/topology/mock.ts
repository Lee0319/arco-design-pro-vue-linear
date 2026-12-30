/** 网络拓扑概览演示数据 */

export interface RoleStat {
  role: 'controller' | 'switch' | 'router';
  total: number;
  online: number;
  offline: number;
}

export interface TopologyOverview {
  devices: { total: number; online: number; standby: number; offline: number };
  links: { total: number; healthy: number; down: number; utilization: number };
  controllers: { master: number; standby: number; connections: number };
  roleStats: RoleStat[];
}

export const TOPOLOGY: TopologyOverview = {
  devices: { total: 10, online: 8, standby: 1, offline: 1 },
  links: { total: 18, healthy: 17, down: 1, utilization: 46 },
  controllers: { master: 1, standby: 1, connections: 9 },
  roleStats: [
    { role: 'controller', total: 2, online: 1, offline: 0 },
    { role: 'switch', total: 6, online: 5, offline: 1 },
    { role: 'router', total: 2, online: 2, offline: 0 },
  ],
};
