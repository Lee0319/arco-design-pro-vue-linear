import { DEFAULT_LAYOUT } from '../base';
import { AppRouteRecordRaw } from '../types';

/**
 * 模型中心（子系统）路由。
 *
 * 菜单只保留两层：业务分组（仪表盘 / 数据可视化 / 列表页 / 表单页 / 详情页）+ 具体页面。
 * 因此不再套一层 "/model" 菜单节点，各分组直接使用 /model 前缀的绝对路径，
 * /model 本身只做重定向并隐藏出菜单。
 */
const MODEL_ROUTES: AppRouteRecordRaw[] = [
  {
    path: '/model',
    name: 'model',
    component: DEFAULT_LAYOUT,
    redirect: '/model/dashboard/workplace',
    meta: {
      requiresAuth: true,
      hideInMenu: true,
    },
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
      order: 0,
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
    path: '/model/dashboard',
    name: 'ModelDashboard',
    component: DEFAULT_LAYOUT,
    meta: {
      locale: 'menu.dashboard',
      icon: 'icon-dashboard',
      requiresAuth: true,
      order: 1,
    },
    children: [
      {
        path: 'workplace',
        name: 'ModelWorkplace',
        component: () => import('@/views/model/dashboard/workplace/index.vue'),
        meta: {
          locale: 'menu.dashboard.workplace',
          requiresAuth: true,
          roles: ['*'],
        },
      },
      {
        path: 'monitor',
        name: 'ModelMonitor',
        component: () => import('@/views/model/dashboard/monitor/index.vue'),
        meta: {
          locale: 'menu.dashboard.monitor',
          requiresAuth: true,
          roles: ['admin'],
        },
      },
    ],
  },
  {
    path: '/model/visualization',
    name: 'ModelVisualization',
    component: DEFAULT_LAYOUT,
    meta: {
      locale: 'menu.visualization',
      icon: 'icon-apps',
      requiresAuth: true,
      order: 2,
    },
    children: [
      {
        path: 'data-analysis',
        name: 'ModelDataAnalysis',
        component: () =>
          import('@/views/model/visualization/data-analysis/index.vue'),
        meta: {
          locale: 'menu.visualization.dataAnalysis',
          requiresAuth: true,
          roles: ['admin'],
        },
      },
      {
        path: 'multi-dimension-data-analysis',
        name: 'ModelMultiDimensionDataAnalysis',
        component: () =>
          import(
            '@/views/model/visualization/multi-dimension-data-analysis/index.vue'
          ),
        meta: {
          locale: 'menu.visualization.multiDimensionDataAnalysis',
          requiresAuth: true,
          roles: ['admin'],
        },
      },
    ],
  },
  {
    path: '/model/list',
    name: 'ModelList',
    component: DEFAULT_LAYOUT,
    meta: {
      locale: 'menu.list',
      icon: 'icon-list',
      requiresAuth: true,
      order: 3,
    },
    children: [
      {
        path: 'table',
        name: 'ModelListTable',
        component: () => import('@/views/model/list/table/index.vue'),
        meta: {
          locale: 'menu.list.table',
          requiresAuth: true,
          roles: ['*'],
        },
      },
      {
        path: 'search-table',
        name: 'ModelSearchTable',
        component: () => import('@/views/model/list/search-table/index.vue'),
        meta: {
          locale: 'menu.list.searchTable',
          requiresAuth: true,
          roles: ['*'],
        },
      },
      {
        path: 'card',
        name: 'ModelCardList',
        component: () => import('@/views/model/list/card/index.vue'),
        meta: {
          locale: 'menu.list.cardList',
          requiresAuth: true,
          roles: ['*'],
        },
      },
    ],
  },
  {
    path: '/model/form',
    name: 'ModelForm',
    component: DEFAULT_LAYOUT,
    meta: {
      locale: 'menu.form',
      icon: 'icon-settings',
      requiresAuth: true,
      order: 4,
    },
    children: [
      {
        path: 'step',
        name: 'ModelStepForm',
        component: () => import('@/views/model/form/step/index.vue'),
        meta: {
          locale: 'menu.form.step',
          requiresAuth: true,
          roles: ['admin'],
        },
      },
      {
        path: 'group',
        name: 'ModelGroupForm',
        component: () => import('@/views/model/form/group/index.vue'),
        meta: {
          locale: 'menu.form.group',
          requiresAuth: true,
          roles: ['admin'],
        },
      },
    ],
  },
  {
    path: '/model/profile',
    name: 'ModelProfile',
    component: DEFAULT_LAYOUT,
    meta: {
      locale: 'menu.profile',
      icon: 'icon-file',
      requiresAuth: true,
      order: 5,
    },
    children: [
      {
        path: 'basic',
        name: 'ModelProfileBasic',
        component: () => import('@/views/model/profile/basic/index.vue'),
        meta: {
          locale: 'menu.profile.basic',
          requiresAuth: true,
          roles: ['admin'],
        },
      },
    ],
  },
];

export default MODEL_ROUTES;
