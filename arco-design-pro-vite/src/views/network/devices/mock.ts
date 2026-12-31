/** 设备管理演示数据，接口接入前先撑起列表形态 */

export type DeviceRole = 'controller' | 'switch' | 'router';
export type DeviceStatus = 'online' | 'standby' | 'offline';

export interface DeviceItem {
  id: string;
  /** 设备名称 */
  name: string;
  role: DeviceRole;
  ip: string;
  status: DeviceStatus;
  model: string;
  version: string;
  ports: number;
  /** 端口/带宽负载 0-100 */
  utilization: number;
  zone: string;
  heartbeat: string;
  remark?: string;
}

const ROLE_MODELS: Record<DeviceRole, string[]> = {
  controller: ['SDN Controller 集群节点'],
  switch: ['S5735-L24T4S-A', 'S6720-30C-EI'],
  router: ['AR6121', 'NE22E-200F'],
};

const ROLE_PORTS: Record<DeviceRole, number[]> = {
  controller: [2],
  switch: [28, 52],
  router: [8, 16],
};

const HEARTBEAT = '2026-12-29 14:32:05';

const rows: Array<[DeviceRole, string, DeviceStatus, number, string]> = [
  ['controller', 'ctrl-master-01', 'online', 1, 'core'],
  ['controller', 'ctrl-standby-02', 'standby', 1, 'core'],
  ['switch', 'sw-core-01', 'online', 0, 'core'],
  ['switch', 'sw-core-02', 'online', 0, 'core'],
  ['switch', 'sw-agg-01', 'online', 0, 'aggregation'],
  ['switch', 'sw-agg-02', 'online', 0, 'aggregation'],
  ['switch', 'sw-access-01', 'online', 0, 'access'],
  ['switch', 'sw-access-02', 'offline', 0, 'access'],
  ['router', 'rt-edge-01', 'online', 0, 'edge'],
  ['router', 'rt-edge-02', 'online', 0, 'edge'],
];

export const DEVICE_LIST: DeviceItem[] = rows.map(
  ([role, name, status, variant, zone], index) => {
    const models = ROLE_MODELS[role];
    const ports = ROLE_PORTS[role];
    return {
      id: `device-${index}`,
      name,
      role,
      ip: `10.${variant + 1}.${Math.floor(index / 3)}.${10 + index}`,
      status,
      model: models[variant % models.length],
      version: role === 'controller' ? 'v1.8.2' : `v${2.1 + index * 0.1}.0`,
      ports: ports[variant % ports.length],
      utilization: status === 'offline' ? 0 : 18 + ((index * 13) % 65),
      zone,
      heartbeat: status === 'offline' ? '2026-12-29 09:14:37' : HEARTBEAT,
    };
  }
);

export const ZONES = ['core', 'aggregation', 'access', 'edge'] as const;

export interface DeviceDraft {
  name: string;
  role: DeviceRole;
  ip: string;
  zone: string;
  model?: string;
  remark?: string;
  status?: DeviceStatus;
}

export const buildDevice = (draft: DeviceDraft): DeviceItem => {
  const status = draft.status ?? 'online';
  return {
    id: `device-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    name: draft.name,
    role: draft.role,
    ip: draft.ip,
    status,
    model: draft.model || ROLE_MODELS[draft.role][0],
    version: draft.role === 'controller' ? 'v1.8.2' : 'v2.1.0',
    ports: ROLE_PORTS[draft.role][0],
    utilization: status === 'offline' ? 0 : 20,
    zone: draft.zone,
    heartbeat: status === 'offline' ? '—' : HEARTBEAT,
    remark: draft.remark,
  };
};

export const DISCOVERY_POOL: DeviceDraft[] = [
  {
    name: 'sw-access-03',
    role: 'switch',
    ip: '10.2.2.17',
    zone: 'access',
    model: 'S5735-L24T4S-A',
  },
  {
    name: 'rt-edge-03',
    role: 'router',
    ip: '10.4.2.18',
    zone: 'edge',
    model: 'AR6121',
  },
  {
    name: 'sw-agg-03',
    role: 'switch',
    ip: '10.1.2.19',
    zone: 'aggregation',
    model: 'S6720-30C-EI',
  },
  {
    name: 'ctrl-node-03',
    role: 'controller',
    ip: '10.0.2.20',
    zone: 'core',
  },
];
