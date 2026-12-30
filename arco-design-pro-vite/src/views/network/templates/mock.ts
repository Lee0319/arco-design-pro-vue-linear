/** 指令模板演示数据 */

export type TemplateType = 'cli' | 'netconf' | 'rest';

export interface TemplateItem {
  id: string;
  name: string;
  type: TemplateType;
  summary: string;
  usageCount: number;
  updatedAt: string;
}

export const TEMPLATE_LIST: TemplateItem[] = [
  {
    id: 'tpl-01',
    name: '批量配置 VLAN 端口',
    type: 'cli',
    summary: '按端口组批量创建 VLAN 并加入接入端口',
    usageCount: 128,
    updatedAt: '2026-12-28 17:20:11',
  },
  {
    id: 'tpl-02',
    name: '控制器流表下发',
    type: 'rest',
    summary: '通过 Northbound API 向交换机写入流表条目',
    usageCount: 96,
    updatedAt: '2026-12-28 15:02:47',
  },
  {
    id: 'tpl-03',
    name: 'NetConf 接口备份',
    type: 'netconf',
    summary: '订阅设备配置变更并生成备份快照',
    usageCount: 45,
    updatedAt: '2026-12-27 10:44:09',
  },
  {
    id: 'tpl-04',
    name: 'ACL 规则批量回收',
    type: 'cli',
    summary: '按目标网段清除过期 ACL 条目并校验残留',
    usageCount: 73,
    updatedAt: '2026-12-26 19:31:55',
  },
  {
    id: 'tpl-05',
    name: 'BGP 邻居巡检',
    type: 'rest',
    summary: '读取邻居状态与路由前缀，输出异常清单',
    usageCount: 58,
    updatedAt: '2026-12-25 09:18:26',
  },
  {
    id: 'tpl-06',
    name: '设备基线核对',
    type: 'netconf',
    summary: '比对运行配置与基线模板，输出漂移项',
    usageCount: 31,
    updatedAt: '2026-12-24 16:07:40',
  },
];
