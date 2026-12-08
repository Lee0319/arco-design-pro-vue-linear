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
    redirect: '/network/plaza',
    meta: {
      requiresAuth: true,
      hideInMenu: true,
    },
  },
  {
    path: '/network/plaza',
    name: 'NetworkPlaza',
    component: DEFAULT_LAYOUT,
    meta: {
      locale: 'menu.network.plaza',
      icon: 'icon-apps',
      // 单页面菜单：不展开子级，直接作为一级菜单项
      hideChildrenInMenu: true,
      requiresAuth: true,
      order: 0,
    },
    children: [
      {
        path: '',
        name: 'NetworkPlazaPage',
        component: () => import('@/views/network/plaza/index.vue'),
        meta: {
          requiresAuth: true,
          roles: ['*'],
          // 菜单高亮跟随一级菜单项
          activeMenu: 'NetworkPlaza',
        },
      },
      {
        path: 'detail/:id',
        name: 'NetworkPlazaDetail',
        component: () => import('@/views/network/plaza/detail/index.vue'),
        meta: {
          requiresAuth: true,
          roles: ['*'],
          hideInMenu: true,
          activeMenu: 'NetworkPlaza',
        },
      },
    ],
  },
  {
    path: '/network/inference',
    name: 'NetworkInference',
    component: DEFAULT_LAYOUT,
    meta: {
      locale: 'menu.network.inference',
      icon: 'icon-robot',
      // 单页面菜单：不展开子级，直接作为一级菜单项
      hideChildrenInMenu: true,
      requiresAuth: true,
      order: 1,
    },
    children: [
      {
        path: '',
        name: 'NetworkInferencePage',
        component: () => import('@/views/network/inference/index.vue'),
        meta: {
          requiresAuth: true,
          roles: ['*'],
          // 菜单高亮跟随一级菜单项
          activeMenu: 'NetworkInference',
        },
      },
    ],
  },
  {
    path: '/network/batch-inference',
    name: 'NetworkBatchInference',
    component: DEFAULT_LAYOUT,
    meta: {
      locale: 'menu.network.batchInference',
      icon: 'icon-experiment',
      hideChildrenInMenu: true,
      requiresAuth: true,
      order: 2,
    },
    children: [
      {
        path: '',
        name: 'NetworkBatchInferencePage',
        component: () => import('@/views/network/placeholder/index.vue'),
        meta: {
          requiresAuth: true,
          roles: ['*'],
          activeMenu: 'NetworkBatchInference',
        },
      },
    ],
  },
  {
    path: '/network/fine-tune',
    name: 'NetworkFineTune',
    component: DEFAULT_LAYOUT,
    meta: {
      locale: 'menu.network.fineTune',
      icon: 'icon-tool',
      hideChildrenInMenu: true,
      requiresAuth: true,
      order: 3,
    },
    children: [
      {
        path: '',
        name: 'NetworkFineTunePage',
        component: () => import('@/views/network/placeholder/index.vue'),
        meta: {
          requiresAuth: true,
          roles: ['*'],
          activeMenu: 'NetworkFineTune',
        },
      },
    ],
  },
  {
    path: '/network/warehouse',
    name: 'NetworkWarehouse',
    component: DEFAULT_LAYOUT,
    meta: {
      locale: 'menu.network.warehouse',
      icon: 'icon-storage',
      hideChildrenInMenu: true,
      requiresAuth: true,
      order: 4,
    },
    children: [
      {
        path: '',
        name: 'NetworkWarehousePage',
        component: () => import('@/views/network/placeholder/index.vue'),
        meta: {
          requiresAuth: true,
          roles: ['*'],
          activeMenu: 'NetworkWarehouse',
        },
      },
    ],
  },
  {
    path: '/network/prompt',
    name: 'NetworkPrompt',
    component: DEFAULT_LAYOUT,
    meta: {
      locale: 'menu.network.prompt',
      icon: 'icon-file',
      hideChildrenInMenu: true,
      requiresAuth: true,
      order: 5,
    },
    children: [
      {
        path: '',
        name: 'NetworkPromptPage',
        component: () => import('@/views/network/placeholder/index.vue'),
        meta: {
          requiresAuth: true,
          roles: ['*'],
          activeMenu: 'NetworkPrompt',
        },
      },
    ],
  },
  {
    path: '/network/dataset',
    name: 'NetworkDataset',
    component: DEFAULT_LAYOUT,
    meta: {
      locale: 'menu.network.dataset',
      icon: 'icon-folder',
      hideChildrenInMenu: true,
      requiresAuth: true,
      order: 6,
    },
    children: [
      {
        path: '',
        name: 'NetworkDatasetPage',
        component: () => import('@/views/network/placeholder/index.vue'),
        meta: {
          requiresAuth: true,
          roles: ['*'],
          activeMenu: 'NetworkDataset',
        },
      },
    ],
  },
  {
    path: '/network/monitor',
    name: 'NetworkMonitor',
    component: DEFAULT_LAYOUT,
    meta: {
      locale: 'menu.network.monitor',
      icon: 'icon-notification',
      hideChildrenInMenu: true,
      requiresAuth: true,
      order: 7,
    },
    children: [
      {
        path: '',
        name: 'NetworkMonitorPage',
        component: () => import('@/views/network/placeholder/index.vue'),
        meta: {
          requiresAuth: true,
          roles: ['*'],
          activeMenu: 'NetworkMonitor',
        },
      },
    ],
  },
  {
    path: '/network/usage',
    name: 'NetworkUsage',
    component: DEFAULT_LAYOUT,
    meta: {
      locale: 'menu.network.usage',
      icon: 'icon-bar-chart',
      hideChildrenInMenu: true,
      requiresAuth: true,
      order: 8,
    },
    children: [
      {
        path: '',
        name: 'NetworkUsagePage',
        component: () => import('@/views/network/placeholder/index.vue'),
        meta: {
          requiresAuth: true,
          roles: ['*'],
          activeMenu: 'NetworkUsage',
        },
      },
    ],
  },
];

export default NETWORK_ROUTES;
