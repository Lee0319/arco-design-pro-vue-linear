/** 虚拟网络演示数据：VPC 与安全组 */

export type VnetStatus = 'active' | 'idle';

export interface VirtualNetwork {
  id: string;
  name: string;
  cidr: string;
  subnets: number;
  securityGroups: number;
  instances: number;
  status: VnetStatus;
}

export const VNET_LIST: VirtualNetwork[] = [
  {
    id: 'vnet-01',
    name: '办公业务 VPC',
    cidr: '10.1.2.0/24',
    subnets: 3,
    securityGroups: 2,
    instances: 26,
    status: 'active',
  },
  {
    id: 'vnet-02',
    name: '服务器区 VPC',
    cidr: '172.16.10.0/24',
    subnets: 2,
    securityGroups: 3,
    instances: 18,
    status: 'active',
  },
  {
    id: 'vnet-03',
    name: '物联网接入 VPC',
    cidr: '10.1.4.0/24',
    subnets: 1,
    securityGroups: 1,
    instances: 0,
    status: 'idle',
  },
  {
    id: 'vnet-04',
    name: '边缘出口 VPC',
    cidr: '10.1.3.0/24',
    subnets: 2,
    securityGroups: 2,
    instances: 6,
    status: 'active',
  },
  {
    id: 'vnet-05',
    name: '测试隔离 VPC',
    cidr: '192.168.8.0/24',
    subnets: 1,
    securityGroups: 1,
    instances: 0,
    status: 'idle',
  },
];
