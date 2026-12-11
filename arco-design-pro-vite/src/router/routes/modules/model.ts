import { DEFAULT_LAYOUT } from '../base';
import { AppRouteRecordRaw } from '../types';

/**
 * 模型中心（子系统）路由。
 *
 * 菜单只保留两层：业务分组 + 具体页面。
 * 因此不再套一层 "/model" 菜单节点，各分组直接使用 /model 前缀的绝对路径，
 * /model 本身只做重定向并隐藏出菜单。
 */
const MODEL_ROUTES: AppRouteRecordRaw[] = [
  {
    path: '/model',
    name: 'model',
    component: DEFAULT_LAYOUT,
    redirect: '/model/plaza',
    meta: {
      requiresAuth: true,
      hideInMenu: true,
    },
  },
  {
    path: '/model/overview',
    name: 'ModelOverview',
    component: DEFAULT_LAYOUT,
    meta: {
      locale: 'menu.model.overview',
      icon: 'icon-dashboard',
      hideChildrenInMenu: true,
      requiresAuth: true,
      order: -1,
    },
    children: [
      {
        path: '',
        name: 'ModelOverviewPage',
        component: () => import('@/views/model/overview/index.vue'),
        meta: {
          requiresAuth: true,
          roles: ['*'],
          activeMenu: 'ModelOverview',
        },
      },
    ],
  },
  {
    path: '/model/monitor-center',
    name: 'ModelMonitorCenter',
    component: DEFAULT_LAYOUT,
    meta: {
      locale: 'menu.model.monitorCenter',
      icon: 'icon-desktop',
      // 单页面菜单：不展开子级，直接作为一级菜单项
      hideChildrenInMenu: true,
      requiresAuth: true,
      order: 0,
    },
    children: [
      {
        path: '',
        name: 'ModelMonitorCenterPage',
        component: () => import('@/views/model/monitor-center/index.vue'),
        meta: {
          requiresAuth: true,
          roles: ['*'],
          activeMenu: 'ModelMonitorCenter',
        },
      },
    ],
  },
  {
    path: '/model/plaza',
    name: 'ModelPlaza',
    component: DEFAULT_LAYOUT,
    meta: {
      locale: 'menu.model.plaza',
      icon: 'icon-apps',
      // 单页面菜单：不展开子级，直接作为一级菜单项
      hideChildrenInMenu: true,
      requiresAuth: true,
      order: 1,
    },
    children: [
      {
        path: '',
        name: 'ModelPlazaPage',
        component: () => import('@/views/model/plaza/index.vue'),
        meta: {
          requiresAuth: true,
          roles: ['*'],
          // 菜单高亮跟随一级菜单项
          activeMenu: 'ModelPlaza',
        },
      },
      {
        path: 'detail/:id',
        name: 'ModelPlazaDetail',
        component: () => import('@/views/model/plaza/detail/index.vue'),
        meta: {
          requiresAuth: true,
          roles: ['*'],
          hideInMenu: true,
          activeMenu: 'ModelPlaza',
        },
      },
    ],
  },
  {
    path: '/model/inference',
    name: 'ModelInference',
    component: DEFAULT_LAYOUT,
    meta: {
      locale: 'menu.model.inference',
      icon: 'icon-robot',
      // 单页面菜单：不展开子级，直接作为一级菜单项
      hideChildrenInMenu: true,
      requiresAuth: true,
      order: 2,
    },
    children: [
      {
        path: '',
        name: 'ModelInferencePage',
        component: () => import('@/views/model/inference/index.vue'),
        meta: {
          requiresAuth: true,
          roles: ['*'],
          // 菜单高亮跟随一级菜单项
          activeMenu: 'ModelInference',
        },
      },
    ],
  },
  {
    path: '/model/batch-inference',
    name: 'ModelBatchInference',
    component: DEFAULT_LAYOUT,
    meta: {
      locale: 'menu.model.batchInference',
      icon: 'icon-experiment',
      hideChildrenInMenu: true,
      requiresAuth: true,
      order: 3,
    },
    children: [
      {
        path: '',
        name: 'ModelBatchInferencePage',
        component: () => import('@/views/model/placeholder/index.vue'),
        meta: {
          requiresAuth: true,
          roles: ['*'],
          activeMenu: 'ModelBatchInference',
        },
      },
    ],
  },
  {
    path: '/model/fine-tune',
    name: 'ModelFineTune',
    component: DEFAULT_LAYOUT,
    meta: {
      locale: 'menu.model.fineTune',
      icon: 'icon-tool',
      hideChildrenInMenu: true,
      requiresAuth: true,
      order: 4,
    },
    children: [
      {
        path: '',
        name: 'ModelFineTunePage',
        component: () => import('@/views/model/placeholder/index.vue'),
        meta: {
          requiresAuth: true,
          roles: ['*'],
          activeMenu: 'ModelFineTune',
        },
      },
    ],
  },
  {
    path: '/model/warehouse',
    name: 'ModelWarehouse',
    component: DEFAULT_LAYOUT,
    meta: {
      locale: 'menu.model.warehouse',
      icon: 'icon-storage',
      hideChildrenInMenu: true,
      requiresAuth: true,
      order: 5,
    },
    children: [
      {
        path: '',
        name: 'ModelWarehousePage',
        component: () => import('@/views/model/placeholder/index.vue'),
        meta: {
          requiresAuth: true,
          roles: ['*'],
          activeMenu: 'ModelWarehouse',
        },
      },
    ],
  },
  {
    path: '/model/prompt',
    name: 'ModelPrompt',
    component: DEFAULT_LAYOUT,
    meta: {
      locale: 'menu.model.prompt',
      icon: 'icon-file',
      hideChildrenInMenu: true,
      requiresAuth: true,
      order: 6,
    },
    children: [
      {
        path: '',
        name: 'ModelPromptPage',
        component: () => import('@/views/model/placeholder/index.vue'),
        meta: {
          requiresAuth: true,
          roles: ['*'],
          activeMenu: 'ModelPrompt',
        },
      },
    ],
  },
  {
    path: '/model/dataset',
    name: 'ModelDataset',
    component: DEFAULT_LAYOUT,
    meta: {
      locale: 'menu.model.dataset',
      icon: 'icon-folder',
      hideChildrenInMenu: true,
      requiresAuth: true,
      order: 7,
    },
    children: [
      {
        path: '',
        name: 'ModelDatasetPage',
        component: () => import('@/views/model/placeholder/index.vue'),
        meta: {
          requiresAuth: true,
          roles: ['*'],
          activeMenu: 'ModelDataset',
        },
      },
    ],
  },
  {
    path: '/model/monitor',
    name: 'ModelMonitor',
    component: DEFAULT_LAYOUT,
    meta: {
      locale: 'menu.model.monitor',
      icon: 'icon-notification',
      hideChildrenInMenu: true,
      requiresAuth: true,
      order: 8,
    },
    children: [
      {
        path: '',
        name: 'ModelMonitorPage',
        component: () => import('@/views/model/placeholder/index.vue'),
        meta: {
          requiresAuth: true,
          roles: ['*'],
          activeMenu: 'ModelMonitor',
        },
      },
    ],
  },
  {
    path: '/model/usage',
    name: 'ModelUsage',
    component: DEFAULT_LAYOUT,
    meta: {
      locale: 'menu.model.usage',
      icon: 'icon-bar-chart',
      hideChildrenInMenu: true,
      requiresAuth: true,
      order: 9,
    },
    children: [
      {
        path: '',
        name: 'ModelUsagePage',
        component: () => import('@/views/model/placeholder/index.vue'),
        meta: {
          requiresAuth: true,
          roles: ['*'],
          activeMenu: 'ModelUsage',
        },
      },
    ],
  },
];

export default MODEL_ROUTES;
