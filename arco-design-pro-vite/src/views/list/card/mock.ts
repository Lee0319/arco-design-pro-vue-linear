import Mock from 'mockjs';
import setupMock, { successResponseWrap } from '@/utils/setup-mock';
import { ServiceRecord } from '@/api/list';

const qualityInspectionList: ServiceRecord[] = [
  {
    id: 1,
    name: 'quality',
    title: '视频类-历史导入',
    description: '2021-10-12 00:00:00',
    data: [
      {
        label: '待质检数',
        value: '120',
      },
      {
        label: '积压时长',
        value: '60s',
      },
      {
        label: '待抽检数',
        value: '0',
      },
    ],
  },
  {
    id: 2,
    name: 'quality',
    title: '图文类-图片版权',
    description: '2021-12-11 18:30:00',
    data: [
      {
        label: '待质检数',
        value: '120',
      },
      {
        label: '积压时长',
        value: '60s',
      },
      {
        label: '待抽检数',
        value: '0',
      },
    ],
  },
  {
    id: 3,
    name: 'quality',
    title: '图文类-高清图片',
    description: '2021-10-15 08:10:00',
    data: [
      {
        label: '待质检数',
        value: '120',
      },
      {
        label: '积压时长',
        value: '60s',
      },
      {
        label: '待抽检数',
        value: '0',
      },
    ],
  },
  {
    id: 4,
    name: 'quality',
    title: '音频类-语音转写',
    description: '2021-11-26 14:20:00',
    data: [
      {
        label: '待质检数',
        value: '120',
      },
      {
        label: '积压时长',
        value: '60s',
      },
      {
        label: '待抽检数',
        value: '0',
      },
    ],
  },
  {
    id: 5,
    name: 'quality',
    title: '视频类-直播回放',
    description: '2021-11-02 09:15:00',
    data: [
      { label: '待质检数', value: '120' },
      { label: '积压时长', value: '60s' },
      { label: '待抽检数', value: '0' },
    ],
  },
  {
    id: 6,
    name: 'quality',
    title: '视频类-短视频封面',
    description: '2021-11-08 16:40:00',
    data: [
      { label: '待质检数', value: '120' },
      { label: '积压时长', value: '60s' },
      { label: '待抽检数', value: '0' },
    ],
  },
  {
    id: 7,
    name: 'quality',
    title: '图文类-商品主图',
    description: '2021-11-13 11:05:00',
    data: [
      { label: '待质检数', value: '120' },
      { label: '积压时长', value: '60s' },
      { label: '待抽检数', value: '0' },
    ],
  },
  {
    id: 8,
    name: 'quality',
    title: '图文类-社区帖子',
    description: '2021-11-17 20:22:00',
    data: [
      { label: '待质检数', value: '120' },
      { label: '积压时长', value: '60s' },
      { label: '待抽检数', value: '0' },
    ],
  },
  {
    id: 9,
    name: 'quality',
    title: '音频类-播客节目',
    description: '2021-11-21 07:50:00',
    data: [
      { label: '待质检数', value: '120' },
      { label: '积压时长', value: '60s' },
      { label: '待抽检数', value: '0' },
    ],
  },
  {
    id: 10,
    name: 'quality',
    title: '音频类-客服录音',
    description: '2021-11-24 13:33:00',
    data: [
      { label: '待质检数', value: '120' },
      { label: '积压时长', value: '60s' },
      { label: '待抽检数', value: '0' },
    ],
  },
  {
    id: 11,
    name: 'quality',
    title: '视频类-广告素材',
    description: '2021-11-29 10:08:00',
    data: [
      { label: '待质检数', value: '120' },
      { label: '积压时长', value: '60s' },
      { label: '待抽检数', value: '0' },
    ],
  },
  {
    id: 12,
    name: 'quality',
    title: '图文类-用户评论',
    description: '2021-12-01 15:45:00',
    data: [
      { label: '待质检数', value: '120' },
      { label: '积压时长', value: '60s' },
      { label: '待抽检数', value: '0' },
    ],
  },
  {
    id: 13,
    name: 'quality',
    title: '视频类-影视混剪',
    description: '2021-12-02 09:12:00',
    data: [
      { label: '待质检数', value: '120' },
      { label: '积压时长', value: '60s' },
      { label: '待抽检数', value: '0' },
    ],
  },
  {
    id: 14,
    name: 'quality',
    title: '视频类-综艺片段',
    description: '2021-12-02 10:26:00',
    data: [
      { label: '待质检数', value: '120' },
      { label: '积压时长', value: '60s' },
      { label: '待抽检数', value: '0' },
    ],
  },
  {
    id: 15,
    name: 'quality',
    title: '视频类-体育集锦',
    description: '2021-12-02 11:41:00',
    data: [
      { label: '待质检数', value: '120' },
      { label: '积压时长', value: '60s' },
      { label: '待抽检数', value: '0' },
    ],
  },
  {
    id: 16,
    name: 'quality',
    title: '图文类-详情页图',
    description: '2021-12-02 13:05:00',
    data: [
      { label: '待质检数', value: '120' },
      { label: '积压时长', value: '60s' },
      { label: '待抽检数', value: '0' },
    ],
  },
  {
    id: 17,
    name: 'quality',
    title: '图文类-活动海报',
    description: '2021-12-02 14:18:00',
    data: [
      { label: '待质检数', value: '120' },
      { label: '积压时长', value: '60s' },
      { label: '待抽检数', value: '0' },
    ],
  },
  {
    id: 18,
    name: 'quality',
    title: '图文类-品牌 Logo',
    description: '2021-12-02 15:32:00',
    data: [
      { label: '待质检数', value: '120' },
      { label: '积压时长', value: '60s' },
      { label: '待抽检数', value: '0' },
    ],
  },
  {
    id: 19,
    name: 'quality',
    title: '图文类-长图文章',
    description: '2021-12-02 16:47:00',
    data: [
      { label: '待质检数', value: '120' },
      { label: '积压时长', value: '60s' },
      { label: '待抽检数', value: '0' },
    ],
  },
  {
    id: 20,
    name: 'quality',
    title: '音频类-有声书',
    description: '2021-12-02 17:59:00',
    data: [
      { label: '待质检数', value: '120' },
      { label: '积压时长', value: '60s' },
      { label: '待抽检数', value: '0' },
    ],
  },
  {
    id: 21,
    name: 'quality',
    title: '音频类-音乐片段',
    description: '2021-12-02 19:14:00',
    data: [
      { label: '待质检数', value: '120' },
      { label: '积压时长', value: '60s' },
      { label: '待抽检数', value: '0' },
    ],
  },
  {
    id: 22,
    name: 'quality',
    title: '音频类-直播录音',
    description: '2021-12-02 20:28:00',
    data: [
      { label: '待质检数', value: '120' },
      { label: '积压时长', value: '60s' },
      { label: '待抽检数', value: '0' },
    ],
  },
  {
    id: 23,
    name: 'quality',
    title: '视频类-开屏视频',
    description: '2021-12-02 21:43:00',
    data: [
      { label: '待质检数', value: '120' },
      { label: '积压时长', value: '60s' },
      { label: '待抽检数', value: '0' },
    ],
  },
  {
    id: 24,
    name: 'quality',
    title: '图文类-问答内容',
    description: '2021-12-02 22:57:00',
    data: [
      { label: '待质检数', value: '120' },
      { label: '积压时长', value: '60s' },
      { label: '待抽检数', value: '0' },
    ],
  },
];
const theServiceList: ServiceRecord[] = [
  {
    id: 1,
    icon: 'code',
    title: '漏斗分析',
    description:
      '用户行为分析之漏斗分析模型是企业实现精细化运营、进行用户行为分析的重要数据分析模型。',
    enable: true,
    actionType: 'button',
  },
  {
    id: 2,
    icon: 'edit',
    title: '用户分布',
    description:
      '快速诊断用户人群，地域细分情况，了解数据分布的集中度，以及主要的数据分布的区间段是什么。',
    enable: true,
    actionType: 'button',
    expires: true,
  },
  {
    id: 3,
    icon: 'user',
    title: '资源分发',
    description:
      '移动端动态化资源分发解决方案。提供稳定大流量服务支持、灵活定制的分发圈选规则，通过离线化预加载。',
    enable: false,
    actionType: 'button',
  },
  {
    id: 4,
    icon: 'user',
    title: '用户画像分析',
    description:
      '用户画像就是将典型用户信息标签化，根据用户特征、业务场景和用户行为等信息，构建一个标签化的用户模型。',
    enable: true,
    actionType: 'button',
  },
  {
    id: 5,
    icon: 'code',
    title: '事件分析',
    description:
      '埋点事件的拆解与归因，按渠道、版本、地域等维度自由下钻，快速定位指标波动来源。',
    enable: true,
    actionType: 'button',
  },
  {
    id: 6,
    icon: 'bar-chart',
    title: '留存分析',
    description:
      '按首日、7 日、30 日观察用户留存曲线，支持分组对比与自定义回访口径。',
    enable: true,
    actionType: 'button',
  },
  {
    id: 7,
    icon: 'share-alt',
    title: '行为路径分析',
    description: '还原用户在端内的完整流转路径，识别高流失节点并给出优化建议。',
    enable: false,
    actionType: 'button',
  },
  {
    id: 8,
    icon: 'dashboard',
    title: '实时看板',
    description:
      '秒级刷新的核心指标看板，支持自定义卡片与告警阈值，适合大促及活动期间盯盘。',
    enable: true,
    actionType: 'button',
    expires: true,
  },
  {
    id: 9,
    icon: 'bulb',
    title: '智能推荐',
    description:
      '基于内容特征与用户兴趣的召回、排序一体化推荐服务，支持冷启动与多样性调控。',
    enable: true,
    actionType: 'button',
  },
  {
    id: 10,
    icon: 'safe',
    title: '内容审核',
    description:
      '图文、音视频的多模态机审能力，覆盖涉政、涉黄、暴恐、广告等风险类目。',
    enable: false,
    actionType: 'button',
  },
  {
    id: 11,
    icon: 'download',
    title: '数据导出',
    description:
      '支持将数据集按需导出为 CSV、Excel，或通过 OpenAPI 同步至下游数仓。',
    enable: true,
    actionType: 'button',
  },
  {
    id: 12,
    icon: 'user-group',
    title: '人群圈选',
    description:
      '基于标签与行为规则组合生成人群包，可一键同步至广告投放与消息触达。',
    enable: true,
    actionType: 'button',
    expires: true,
  },
  {
    id: 13,
    icon: 'branch',
    title: '版本对比',
    description: '跨版本对比同一指标的表现差异，定位发版后的波动与回退问题。',
    enable: true,
    actionType: 'button',
  },
  {
    id: 14,
    icon: 'link',
    title: '归因分析',
    description: '按触点与时间窗口配置归因模型，量化各渠道对转化的贡献。',
    enable: false,
    actionType: 'button',
  },
  {
    id: 15,
    icon: 'group',
    title: '分群洞察',
    description: '自动发现高价值人群特征，输出可落地的精细运营建议。',
    enable: true,
    actionType: 'button',
  },
  {
    id: 16,
    icon: 'dashboard',
    title: '指标看板',
    description: '自定义指标卡片与筛选条件，支持看板分享与订阅推送。',
    enable: true,
    actionType: 'button',
    expires: true,
  },
  {
    id: 17,
    icon: 'tag',
    title: '内容标签',
    description: '基于多模态模型为图文音视频自动打标，支撑检索与推荐。',
    enable: true,
    actionType: 'button',
  },
  {
    id: 18,
    icon: 'share-alt',
    title: '相似内容推荐',
    description: '以内容找内容的向量召回能力，适用于详情页相关推荐位。',
    enable: false,
    actionType: 'button',
  },
  {
    id: 19,
    icon: 'bulb',
    title: '冷启动扶持',
    description: '针对新发布内容给予曝光扶持，按点击反馈动态调整扶持力度。',
    enable: true,
    actionType: 'button',
  },
  {
    id: 20,
    icon: 'notification',
    title: '消息触达',
    description: '站内信、推送、短信多通道编排，支持到达率与打扰度控制。',
    enable: true,
    actionType: 'button',
  },
  {
    id: 21,
    icon: 'download',
    title: '人群导出',
    description: '将圈选人群包导出至广告平台或 CRM，支持加密与权限审批。',
    enable: false,
    actionType: 'button',
  },
  {
    id: 22,
    icon: 'link',
    title: '广告归因',
    description: '打通曝光、点击与转化链路，还原广告计划维度的投放效果。',
    enable: true,
    actionType: 'button',
    expires: true,
  },
  {
    id: 23,
    icon: 'bar-chart',
    title: '渠道分析',
    description: '按渠道来源拆解新增、活跃与付费，识别高质量渠道与作弊流量。',
    enable: true,
    actionType: 'button',
  },
  {
    id: 24,
    icon: 'experiment',
    title: '实验平台',
    description: 'A/B 实验的流量分桶、指标显著性检验与灰度放量一体化管理。',
    enable: false,
    actionType: 'button',
  },
];
const rulesPresetList: ServiceRecord[] = [
  {
    id: 1,
    title: '内容屏蔽规则',
    description:
      '用户在执行特定的内容分发任务时，可使用内容屏蔽规则根据特定标签，过滤内容集合。',
    enable: true,
    actionType: 'switch',
  },
  {
    id: 2,
    title: '内容置顶规则',
    description:
      '该规则支持用户在执行特定内容分发任务时，对固定的几条内容置顶。',
    enable: true,
    actionType: 'switch',
  },
  {
    id: 3,
    title: '内容加权规则',
    description: '选定内容加权规则后可自定义从不同内容集合获取内容的概率。',
    enable: false,
    actionType: 'switch',
  },
  {
    id: 4,
    title: '内容分发规则',
    description: '内容分发时，对某些内容需要固定在C端展示的位置。',
    enable: true,
    actionType: 'switch',
  },
  {
    id: 5,
    title: '违禁内容识别',
    description: '精准识别赌博、刀枪、毒品、造假、贩假等违规物品和违规行为。',
    enable: false,
    actionType: 'switch',
  },
  {
    id: 6,
    title: '多语言文字符号识别',
    description:
      '精准识别英语、维语、藏语、蒙古语、朝鲜语等多种语言以及emoji表情形态的语义识别。',
    enable: false,
    actionType: 'switch',
  },
  {
    id: 7,
    title: '内容去重规则',
    description:
      '同一批次分发时对标题、正文、画面做相似度比对，命中阈值的内容自动合并或剔除。',
    enable: true,
    actionType: 'switch',
  },
  {
    id: 8,
    title: '内容打散规则',
    description:
      '对同质化内容做时间与位置上的打散，避免相似内容在同一屏集中曝光。',
    enable: true,
    actionType: 'switch',
  },
  {
    id: 9,
    title: '低质内容过滤',
    description:
      '识别模糊、黑边、拉伸、静音、纯色帧等低质素材，降低其分发权重。',
    enable: false,
    actionType: 'switch',
  },
  {
    id: 10,
    title: '版权内容识别',
    description:
      '对影视、音乐、赛事等版权素材做指纹比对，命中后进入授权核验流程。',
    enable: false,
    actionType: 'switch',
  },
  {
    id: 11,
    title: '敏感词过滤',
    description:
      '支持自定义词库与正则组合，命中后可按分级采取拦截、替换或转人工策略。',
    enable: true,
    actionType: 'switch',
  },
  {
    id: 12,
    title: '内容召回策略',
    description:
      '按热度、时效、兴趣与探索比例配置召回通道权重，平衡内容多样性与点击率。',
    enable: false,
    actionType: 'switch',
  },
  {
    id: 13,
    title: '内容黑名单',
    description:
      '命中的内容或作者直接禁止分发，支持按内容 ID、作者 ID、类目批量配置。',
    enable: true,
    actionType: 'switch',
  },
  {
    id: 14,
    title: '内容白名单',
    description: '对优质合作方内容免检直发，可按栏目与时效设置白名单有效期。',
    enable: true,
    actionType: 'switch',
  },
  {
    id: 15,
    title: '时效内容加权',
    description: '对新闻、赛事等强时效内容按发布时间衰减加权，过期自动降权。',
    enable: false,
    actionType: 'switch',
  },
  {
    id: 16,
    title: '地域定向规则',
    description: '按省市维度控制内容可见范围，支持按 IP 与定位双重校验。',
    enable: true,
    actionType: 'switch',
  },
  {
    id: 17,
    title: '端内位置规则',
    description: '指定内容在端内固定坑位的展示位置与展示时长。',
    enable: false,
    actionType: 'switch',
  },
  {
    id: 18,
    title: '未成年人保护',
    description: '对未成年账号屏蔽不适龄内容，并限制夜间分发时段。',
    enable: true,
    actionType: 'switch',
  },
  {
    id: 19,
    title: '广告内容标识',
    description: '自动识别商业推广内容并强制打上广告标识，未标识不予分发。',
    enable: true,
    actionType: 'switch',
  },
  {
    id: 20,
    title: '互动数据门槛',
    description: '内容进入推荐池前需满足最低完播、点赞、评论等互动门槛。',
    enable: false,
    actionType: 'switch',
  },
  {
    id: 21,
    title: '重复曝光控制',
    description: '同一用户对同类内容的曝光频次上限，减少同质内容重复触达。',
    enable: true,
    actionType: 'switch',
  },
  {
    id: 22,
    title: '内容降权规则',
    description: '对标题党、低俗擦边等内容做梯度降权，保留申诉与恢复通道。',
    enable: true,
    actionType: 'switch',
  },
  {
    id: 23,
    title: '内容复审规则',
    description: '对高流量内容触发人工复审，未通过前暂停分发。',
    enable: false,
    actionType: 'switch',
  },
  {
    id: 24,
    title: '分发频次限制',
    description: '按作者维度限制单位时间内可分发的条数，抑制批量灌水。',
    enable: false,
    actionType: 'switch',
  },
];

setupMock({
  setup() {
    // Quality Inspection
    Mock.mock(new RegExp('/api/list/quality-inspection'), () => {
      return successResponseWrap(
        qualityInspectionList.map((_, index) => ({
          ...qualityInspectionList[index % qualityInspectionList.length],
          id: Mock.Random.guid(),
        }))
      );
    });

    // the service
    Mock.mock(new RegExp('/api/list/the-service'), () => {
      return successResponseWrap(
        theServiceList.map((_, index) => ({
          ...theServiceList[index % theServiceList.length],
          id: Mock.Random.guid(),
        }))
      );
    });

    // rules preset
    Mock.mock(new RegExp('/api/list/rules-preset'), () => {
      return successResponseWrap(
        rulesPresetList.map((_, index) => ({
          ...rulesPresetList[index % rulesPresetList.length],
          id: Mock.Random.guid(),
        }))
      );
    });
  },
});
