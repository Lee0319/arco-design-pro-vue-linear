/**
 * 子系统注册表
 *
 * 新增一个子系统只需要两步：
 * 1. 这里追加一条配置（id / 名称词条 / 图标 / 路由前缀 / 首页路径）
 * 2. 在 src/router/routes/modules/ 下新建同名路由模块，path 使用该前缀
 *
 * 导航栏切换器、菜单过滤都读取这份配置，不需要改其他文件。
 */
import modelCenterLogo from '@/assets/model-center-logo.svg?url';
import networkLogo from '@/assets/network-logo.svg?url';

/** 未单独配置 logo 的子系统使用的默认 LOGO */
export const DEFAULT_SUBSYSTEM_LOGO =
  '//p3-armor.byteimg.com/tos-cn-i-49unhts6dw/dfdba5317c0c20ce20e64fac803d52bc.svg~tplv-49unhts6dw-image.image';

export interface SubsystemConfig {
  /** 唯一标识 */
  id: string;
  /** i18n 词条，显示在切换器上 */
  locale: string;
  /** 菜单图标组件名（Arco 图标，如 icon-robot） */
  icon: string;
  /** 导航栏 LOGO 地址，不填则使用默认 LOGO */
  logo?: string;
  /**
   * 路由前缀，不带结尾斜杠。
   * 基础子系统固定为 '/'，作为兜底，承载没有归属其他前缀的路由。
   */
  prefix: string;
  /** 切换子系统后跳转的首页 */
  home: string;
  /** 排序，小的在前 */
  order?: number;
}

export const SUBSYSTEMS: SubsystemConfig[] = [
  {
    id: 'base',
    locale: 'subsystem.base',
    icon: 'icon-apps',
    prefix: '/',
    home: '/dashboard/workplace',
    order: 0,
  },
  {
    id: 'model',
    locale: 'subsystem.model',
    icon: 'icon-robot',
    logo: modelCenterLogo,
    prefix: '/model',
    home: '/model/plaza',
    order: 1,
  },
  {
    id: 'network',
    locale: 'subsystem.network',
    icon: 'icon-cloud',
    logo: networkLogo,
    prefix: '/network',
    home: '/network/topology',
    order: 2,
  },
];

const FALLBACK = SUBSYSTEMS.find(
  (item) => item.prefix === '/'
) as SubsystemConfig;

/** 按 order 升序排列的子系统列表 */
export function getSubsystems(): SubsystemConfig[] {
  return [...SUBSYSTEMS].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}

/** 判断某个路径是否属于指定前缀 */
function isUnderPrefix(path: string, prefix: string): boolean {
  if (prefix === '/') return true;
  return path === prefix || path.startsWith(`${prefix}/`);
}

/**
 * 按当前路由路径匹配所属子系统（最长前缀优先，'/' 兜底）。
 * 菜单过滤也复用它：某个一级菜单的 path 属于哪个子系统，就只在该子系统下展示。
 */
export function matchSubsystem(path: string): SubsystemConfig {
  const matched = SUBSYSTEMS.filter(
    (item) => item.prefix !== '/' && isUnderPrefix(path, item.prefix)
  ).sort((a, b) => b.prefix.length - a.prefix.length)[0];

  return matched || FALLBACK;
}

/** 按 id 查找子系统 */
export function getSubsystemById(id: string): SubsystemConfig | undefined {
  return SUBSYSTEMS.find((item) => item.id === id);
}
