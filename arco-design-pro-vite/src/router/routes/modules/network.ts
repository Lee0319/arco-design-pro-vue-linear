import { DEFAULT_LAYOUT } from '../base';
import { AppRouteRecordRaw } from '../types';

/**
 * 网络运维平台（子系统）路由。
 *
 * 菜单只保留两层：业务分组 + 具体页面。
 * 因此不再套一层 "/network" 菜单节点，各分组直接使用 /network 前缀的绝对路径，
 * /network 本身只做重定向并隐藏出菜单。
 */
const NETWORK_ROUTES: AppRouteRecordRaw[] = [
  {
    path: '/network',
    name: 'network',
    component: DEFAULT_LAYOUT,
    redirect: '/network/topology',
    meta: {
      requiresAuth: true,
      hideInMenu: true,
    },
  },
  {
    path: '/network/topology',
    name: 'NetworkTopology',
    component: DEFAULT_LAYOUT,
    meta: {
      locale: 'menu.network.topology',
      icon: 'icon-share-alt',
      hideChildrenInMenu: true,
      requiresAuth: true,
      order: 0,
    },
    children: [
      {
        path: '',
        name: 'NetworkTopologyPage',
        component: () => import('@/views/network/topology/index.vue'),
        meta: {
          requiresAuth: true,
          roles: ['*'],
          activeMenu: 'NetworkTopology',
        },
      },
    ],
  },
  {
    path: '/network/devices',
    name: 'NetworkDevices',
    component: DEFAULT_LAYOUT,
    meta: {
      locale: 'menu.network.devices',
      icon: 'icon-computer',
      hideChildrenInMenu: true,
      requiresAuth: true,
      order: 1,
    },
    children: [
      {
        path: '',
        name: 'NetworkDevicesPage',
        component: () => import('@/views/network/devices/index.vue'),
        meta: {
          requiresAuth: true,
          roles: ['*'],
          activeMenu: 'NetworkDevices',
        },
      },
    ],
  },
  {
    path: '/network/controllers',
    name: 'NetworkControllers',
    component: DEFAULT_LAYOUT,
    meta: {
      locale: 'menu.network.controllers',
      icon: 'icon-cloud',
      hideChildrenInMenu: true,
      requiresAuth: true,
      order: 2,
    },
    children: [
      {
        path: '',
        name: 'NetworkControllersPage',
        component: () => import('@/views/network/controllers/index.vue'),
        meta: {
          requiresAuth: true,
          roles: ['*'],
          activeMenu: 'NetworkControllers',
        },
      },
    ],
  },
  {
    path: '/network/assets',
    name: 'NetworkAssets',
    component: DEFAULT_LAYOUT,
    meta: {
      locale: 'menu.network.assets',
      icon: 'icon-storage',
      hideChildrenInMenu: true,
      requiresAuth: true,
      order: 3,
    },
    children: [
      {
        path: '',
        name: 'NetworkAssetsPage',
        component: () => import('@/views/network/assets/index.vue'),
        meta: {
          requiresAuth: true,
          roles: ['*'],
          activeMenu: 'NetworkAssets',
        },
      },
    ],
  },
  {
    path: '/network/virtual-network',
    name: 'NetworkVirtualNetwork',
    component: DEFAULT_LAYOUT,
    meta: {
      locale: 'menu.network.virtualNetwork',
      icon: 'icon-share-internal',
      hideChildrenInMenu: true,
      requiresAuth: true,
      order: 4,
    },
    children: [
      {
        path: '',
        name: 'NetworkVirtualNetworkPage',
        component: () => import('@/views/network/virtual-network/index.vue'),
        meta: {
          requiresAuth: true,
          roles: ['*'],
          activeMenu: 'NetworkVirtualNetwork',
        },
      },
    ],
  },
  {
    path: '/network/config-push',
    name: 'NetworkConfigPush',
    component: DEFAULT_LAYOUT,
    meta: {
      locale: 'menu.network.configPush',
      icon: 'icon-upload',
      hideChildrenInMenu: true,
      requiresAuth: true,
      order: 5,
    },
    children: [
      {
        path: '',
        name: 'NetworkConfigPushPage',
        component: () => import('@/views/network/config-push/index.vue'),
        meta: {
          requiresAuth: true,
          roles: ['*'],
          activeMenu: 'NetworkConfigPush',
        },
      },
    ],
  },
  {
    path: '/network/policy',
    name: 'NetworkPolicy',
    component: DEFAULT_LAYOUT,
    meta: {
      locale: 'menu.network.policy',
      icon: 'icon-safe',
      hideChildrenInMenu: true,
      requiresAuth: true,
      order: 6,
    },
    children: [
      {
        path: '',
        name: 'NetworkPolicyPage',
        component: () => import('@/views/network/policy/index.vue'),
        meta: {
          requiresAuth: true,
          roles: ['*'],
          activeMenu: 'NetworkPolicy',
        },
      },
    ],
  },
  {
    path: '/network/templates',
    name: 'NetworkTemplates',
    component: DEFAULT_LAYOUT,
    meta: {
      locale: 'menu.network.templates',
      icon: 'icon-code',
      hideChildrenInMenu: true,
      requiresAuth: true,
      order: 7,
    },
    children: [
      {
        path: '',
        name: 'NetworkTemplatesPage',
        component: () => import('@/views/network/templates/index.vue'),
        meta: {
          requiresAuth: true,
          roles: ['*'],
          activeMenu: 'NetworkTemplates',
        },
      },
    ],
  },
  {
    path: '/network/collection',
    name: 'NetworkCollection',
    component: DEFAULT_LAYOUT,
    meta: {
      locale: 'menu.network.collection',
      icon: 'icon-import',
      hideChildrenInMenu: true,
      requiresAuth: true,
      order: 8,
    },
    children: [
      {
        path: '',
        name: 'NetworkCollectionPage',
        component: () => import('@/views/network/collection/index.vue'),
        meta: {
          requiresAuth: true,
          roles: ['*'],
          activeMenu: 'NetworkCollection',
        },
      },
    ],
  },
  {
    path: '/network/probe',
    name: 'NetworkProbe',
    component: DEFAULT_LAYOUT,
    meta: {
      locale: 'menu.network.probe',
      icon: 'icon-eye',
      hideChildrenInMenu: true,
      requiresAuth: true,
      order: 9,
    },
    children: [
      {
        path: '',
        name: 'NetworkProbePage',
        component: () => import('@/views/network/probe/index.vue'),
        meta: {
          requiresAuth: true,
          roles: ['*'],
          activeMenu: 'NetworkProbe',
        },
      },
    ],
  },
  {
    path: '/network/alarms',
    name: 'NetworkAlarms',
    component: DEFAULT_LAYOUT,
    meta: {
      locale: 'menu.network.alarms',
      icon: 'icon-notification',
      hideChildrenInMenu: true,
      requiresAuth: true,
      order: 10,
    },
    children: [
      {
        path: '',
        name: 'NetworkAlarmsPage',
        component: () => import('@/views/network/alarms/index.vue'),
        meta: {
          requiresAuth: true,
          roles: ['*'],
          activeMenu: 'NetworkAlarms',
        },
      },
    ],
  },
  {
    path: '/network/traffic',
    name: 'NetworkTraffic',
    component: DEFAULT_LAYOUT,
    meta: {
      locale: 'menu.network.traffic',
      icon: 'icon-bar-chart',
      hideChildrenInMenu: true,
      requiresAuth: true,
      order: 11,
    },
    children: [
      {
        path: '',
        name: 'NetworkTrafficPage',
        component: () => import('@/views/network/traffic/index.vue'),
        meta: {
          requiresAuth: true,
          roles: ['*'],
          activeMenu: 'NetworkTraffic',
        },
      },
    ],
  },
  {
    path: '/network/audit-log',
    name: 'NetworkAuditLog',
    component: DEFAULT_LAYOUT,
    meta: {
      locale: 'menu.network.auditLog',
      icon: 'icon-history',
      hideChildrenInMenu: true,
      requiresAuth: true,
      order: 12,
    },
    children: [
      {
        path: '',
        name: 'NetworkAuditLogPage',
        component: () => import('@/views/network/audit-log/index.vue'),
        meta: {
          requiresAuth: true,
          roles: ['*'],
          activeMenu: 'NetworkAuditLog',
        },
      },
    ],
  },
];

export default NETWORK_ROUTES;
