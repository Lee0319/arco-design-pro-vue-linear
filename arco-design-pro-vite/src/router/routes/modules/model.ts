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
    path: '/model/inference',
    name: 'ModelInference',
    component: DEFAULT_LAYOUT,
    meta: {
      locale: 'menu.model.inference',
      icon: 'icon-robot',
      // 单页面菜单：不展开子级，直接作为一级菜单项
      hideChildrenInMenu: true,
      requiresAuth: true,
      order: 1,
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
];

export default MODEL_ROUTES;
