/** 资产仓库演示数据：设备、链路、端口、VLAN 与地址池 */

export type AssetType = 'device' | 'link' | 'port' | 'vlan' | 'ipPool';
export type AssetStatus = 'inUse' | 'idle' | 'reserved';

export interface AssetItem {
  id: string;
  name: string;
  type: AssetType;
  identifier: string;
  zone: string;
  status: AssetStatus;
  detail: string;
}

export const ASSET_LIST: AssetItem[] = [
  {
    id: 'asset-01',
    name: '核心交换机 sw-core-01',
    type: 'device',
    identifier: '10.1.1.12',
    zone: 'core',
    status: 'inUse',
    detail: 'S5735-L24T4S-A · 24 端口',
  },
  {
    id: 'asset-02',
    name: '边缘路由器 rt-edge-01',
    type: 'device',
    identifier: '10.1.2.18',
    zone: 'edge',
    status: 'inUse',
    detail: 'AR6121 · 8 端口',
  },
  {
    id: 'asset-03',
    name: '核心互联链路',
    type: 'link',
    identifier: 'sw-core-01 ↔ sw-core-02',
    zone: 'core',
    status: 'inUse',
    detail: '万兆光纤 · 利用率 68%',
  },
  {
    id: 'asset-04',
    name: '汇聚上联端口组',
    type: 'port',
    identifier: 'Eth-Trunk1',
    zone: 'aggregation',
    status: 'inUse',
    detail: '4 × 10G 捆绑',
  },
  {
    id: 'asset-05',
    name: '办公业务 VLAN 10',
    type: 'vlan',
    identifier: 'VLAN 10',
    zone: 'access',
    status: 'inUse',
    detail: '10.1.2.0/24 · 128 地址',
  },
  {
    id: 'asset-06',
    name: '物联网 VLAN 20',
    type: 'vlan',
    identifier: 'VLAN 20',
    zone: 'access',
    status: 'reserved',
    detail: '10.1.4.0/24 · 待接入',
  },
  {
    id: 'asset-07',
    name: '服务器地址池',
    type: 'ipPool',
    identifier: '172.16.10.0/24',
    zone: 'aggregation',
    status: 'idle',
    detail: '可用 86 / 254',
  },
  {
    id: 'asset-08',
    name: '备用路由器 rt-edge-03',
    type: 'device',
    identifier: '10.1.2.20',
    zone: 'edge',
    status: 'reserved',
    detail: 'NE22E-200F · 未上线',
  },
];
