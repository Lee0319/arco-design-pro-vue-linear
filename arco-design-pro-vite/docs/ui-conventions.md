# 前端页面开发规范

面向本仓库（`arco-design-pro-vite`）所有新页面开发。核心一句话：

> **基础页面模板子系统（`src/views/base`，路由前缀 `/`）是唯一的模板来源。新页面 = 选模板页 → 复用骨架与业务组件 → 只写内容区。**

---

## 1. 页面骨架（导航与布局统一）

导航栏、侧边菜单、面包屑、页头背景全部由 `src/layout/default-layout.vue` 提供，页面不要自己实现。

**路由**（`src/router/routes/modules/<模块>.ts`）：

- `component: DEFAULT_LAYOUT`
- `meta.locale` 指向语言包 key（`menu.<模块>.<页面>`），不要写死中文
- `meta.order` 控制菜单顺序，小的在前，可用负数置顶
- 单页面菜单：`hideChildrenInMenu: true`，子路由 `meta.activeMenu` 指回父级 `name`（保证菜单高亮）
- 详情页、编辑页等不进菜单的页面：`hideInMenu: true`

**子系统**（`src/config/subsystems.ts`）：只有新增子系统才需要改，同一子系统内加页面不用动。

**页面根节点**：

```vue
<div class="container">              <!-- 常规页面：负责滚动与圆角 -->
<div class="container container-fill"> <!-- 单卡片满高页面 -->
```

不要在页面里再写 `height: 100%`、`overflow: auto`、背景色。

**页头**：有标题区的页面统一用 `page-header`，不写 `h1`、不自造面包屑；纯看板、异常页、纯跳转页可以不放页头，直接用内容区。

```vue
<page-header :title="$t('menu.model.xxx')" :show-back="false">
  <template #extra><!-- 右侧操作 --></template>
</page-header>
```

页头内 Tab 用 `page-header` 的 `tabOptions`，不要另起 `a-tabs` 做页面级切换。

---

## 2. 模板页索引（复用入口）

| 模板页 | 路由 | 骨架结构 | 适用场景 |
| --- | --- | --- | --- |
| 表格（实时查询） | `/list/table` | `container` → `.general-card` → `page-header` + `realtime-query` + `a-table` | 有搜索、筛选、列设置、新建操作的标准列表 |
| 表格（手动查询） | `/list/search-table` | 同上，筛选换成 `manual-query-filter` + `table-toolbar` | 筛选项多、需要显式「查询/重置」按钮 |
| 卡片列表 | `/list/card` | `page-header` + `realtime-query`（分区切换）+ `a-grid` 卡片 | 广场、仓库、资源墙 |
| 分组表单 | `/form/group` | `a-form` + `.general-card` + 分组标题 | 新建/编辑表单 |
| 分步表单 | `/form/step` | `page-header`（`#extra` 放 `a-steps`）+ `a-spin` | 多步提交流程 |
| 详情页 | `/profile/basic` | `page-header`（`#extra` 放操作按钮）+ 信息区块 | 详情、档案、配置回显 |
| 个人中心 | `/user/info` | `a-grid` 卡片拼装 | 用户/主体信息聚合 |
| 设置页 | `/user/setting` | `a-tabs`（rounded）+ 表单 | 分栏设置 |
| 看板/概览 | `/dashboard/workplace`、`/dashboard/monitor` | 多卡片 `a-grid` + 图表 | 首页、运行概览、指标看板 |
| 数据可视化 | `/visualization/data-analysis`、`/visualization/multi-dimension-data-analysis` | `a-grid` 图表网格 | 分析类页面 |
| 结果页 | `/result/success`、`/result/error` | `a-result` | 提交结果、流程结束 |
| 异常页 | `/exception/403`、`404`、`500` | `a-result` | 错误状态 |
| 登录页 | `/login` | 独立布局，不走 `DEFAULT_LAYOUT` | 认证入口 |

### 2.1 怎么选模板：相似度最大优先

**选定规则**：不按「名字像不像」选，按相似度打分选，取总分最高的那一页作为骨架来源。

| 维度 | 看什么 | 权重 | 严格程度 |
| --- | --- | --- | --- |
| 内容形态 | 指标 / 进度 / 表格 / 图表 / 列表 / 表单 / 图文，这几类的组合是否一致 | 高 | 严格 |
| 页面根结构 | 顶层容器类型（`.container` / `container-fill`）、是单卡片还是多区块 | 高 | 严格 |
| 区块容器 | 用不用 `.general-card`、是不是「父容器 + 子卡片网格」 | 中 | 严格 |
| 交互形态 | 筛选、页内 Tab、跳转、批量操作、行点击 | 中 | 严格 |
| 分栏方式、栅格段数 | 左右分栏 / 等分栅格、每段 24 栅格里怎么切 | — | **灵活，按内容需要定** |

执行要求：

1. 先列候选（同族优先：列表 / 表单 / 详情 / 看板 / 结果），按上表逐项比较，写明对比结论再动手。
2. 选中页的**顶层容器、单卡/多区块形态、卡片容器、子组件划分照搬**；只替换内容组件与文案。
   分栏方式与栅格段数不要求一致——按内容的实际数量和疏密定，视觉上「差不多」即可；不需要为了贴模板把 3 张卡硬拆成左右分栏。
3. 出现需要**组合两个模板**才能落地的情况，视为模板库缺页：先在交付说明里写明缺什么，然后把组合结果回填成一个新模板页（`src/views/base`），页面本身不再自行拼装。
4. 页头、卡片外壳这类「每页都要」的东西，归属模板而不归属页面；页面里不要再出现为对齐而写的 padding。

已评估案例：`model/overview` 的最相似模板是 `/dashboard/workplace`（内容形态、多区块、`a-grid`、`a-card.general-card` 子卡全部命中）。落地后与模板的结构差异为 0：`.container` 直接子级放 `a-space`，区块与卡片外边缘贴 `.container` 左边界 228px，**页面不写任何对齐内边距**；页头可选；顶层等分栅格替代左右分栏，按本节规则不算偏差。

---

现成业务落地参考（模板 + 业务改造后的样子）：

- 指标看板：`src/views/model/overview`（`page-header` + `.general-card` 卡片网格 + `a-statistic` / `a-progress` / `a-table` / `a-list`）
- 卡片广场：`src/views/model/plaza`（`card-wrap` 变体 + `realtime-query`）
- 筛选 + 表格：`src/views/model/inference`（`page-header` + `realtime-query` + `a-table`）

---

## 3. 可复用组件清单

**全局注册**（`src/components/index.ts`，模板里直接用）：`Chart`（ECharts 封装）、`Breadcrumb`

**业务组件**（`src/components/business/`，按需 `import`）：

| 组件 | 作用 |
| --- | --- |
| `page-header` | 页面标题 + `subtitle` 说明 + 返回 + `#extra` 操作区 + `tabOptions` 页内 Tab |
| `realtime-query` | 实时查询：搜索框 + 右侧操作区插槽（导入/新建/刷新/密度/列设置） |
| `manual-query-filter` | 手动查询：筛选项 + 查询/重置 + 分割线，字段配置化（支持 `multiple`） |
| `table-toolbar` | 表格工具栏：左侧总量 + 右侧按钮区插槽 |
| `card-wrap` | 卡片壳（骨架屏 + 图标 + 标题 + 内容） |
| `quality-inspection` / `rules-preset` | 卡片栅格列表 |
| `the-service` | 服务入口卡 |

**hooks**：`useChartOption` + `getThemeColor`（`src/hooks/chart-option.ts`，图表配色跟随主题/暗色）、`useResponsive`、`useLoading`

组件缺能力时：**给原组件加通用 prop / 插槽**，在交付说明里写清改了哪些能力；不复制组件、不在页面里局部 hack。

---

## 4. 元素 → 组件映射

| 视觉元素 | 使用组件 |
| --- | --- |
| 数值指标 | `a-statistic`（`precision` / `show-group-separator`，单位用 `#suffix` 插槽） |
| 状态点 / 状态文案 | `a-badge` |
| 占比、进度 | `a-progress`（`percent` 传 0–1 小数） |
| 分区、分隔线 | `a-divider` |
| 键值信息、对象详情 | `a-descriptions` |
| 列表 | `a-list`（可点击行用 `@click`） |
| 表格 | `a-table`（`columns` + 插槽，`scroll` 只接受对象） |
| 卡片 | `a-card`（页面级卡片加 `.general-card`） |
| 标签 | `a-tag` |
| 标题层级 | `a-typography-title` / `a-typography-text` |
| 布局与间距 | `a-grid` / `a-space`（用 `:col-gap`、`:row-gap`、`:size`，不用 margin 堆砌） |
| 空态 / 加载 | `a-empty` / `a-spin`、`a-skeleton` |
| 操作 | `a-button`、`a-dropdown`、`a-popconfirm` |
| 提示 | `a-alert`、`a-message`、`a-tooltip` |

---

## 5. 样式红线

1. **颜色只能用 token**：`var(--primary-6)`、`var(--color-text-1)`、`rgb(var(--primary-1))`、`rgba(var(--primary-6), 0.1)` 都算合规。Arco 的 token 是 `20,75,255` 这类三元组，所以 `rgb(var(--x))` 就是标准写法；违规的只有 `#RRGGBB` 和带数字字面量的 `rgb(20, 75, 255)`。
2. **禁止 `:deep()` / `::v-deep`**：不允许穿透改组件内部样式。
3. **禁止页面选择器指向 `.arco-*`**：` .arco-card-header { ... }` 一律不允许。
4. 页面 `scoped` 样式只做布局与尺寸（padding、gap、height、width、cursor），行数保持在个位数。参考 `src/views/model/overview/index.vue`：全页三条规则，只有页头/内容区留白与可点击行指针。
5. 卡片统一 `.general-card`，不要自己改 header/body padding、圆角、边框。
6. 需要跟随主题的图表颜色，用 `getThemeColor('--primary-6')`，不要写死色值。
7. 组件内部默认样式（`font-size`、`line-height`、`border-radius`、`background`）一律不覆盖，觉得不合适先确认主题包是否已有 token。
8. `src/components/business/*` 内部的既有覆盖是历史确认过的实现，**可以复用其能力，但不要照抄其写法**，也不要在页面里新增同类覆盖（这三类红线规则已对该目录豁免）。

---

## 6. 开发流程（6 步）

1. **对齐**：确认入口（子系统 / 路由 / 菜单位置）、模板页（按 2.1 相似度打分选，写明对比结论）、元素→组件清单。原型图只取布局与内容元素，不取视觉样式。
2. **骨架**：路由 + 语言包 + `.container` + `page-header`，先跑通空页。
3. **数据层**：页面目录下 `mock.ts`，数值用 `number`（`a-statistic` 不接受字符串）；格式化放组件 `precision` / `show-group-separator`。
4. **组件拼装**：按第 4 节映射表填空，能用组件就不写 `div`。
5. **验证**：`pnpm lint:js` / `pnpm lint:ui` / `pnpm lint:spec`；亮色 + 暗色 + 1280 宽 + 关键交互真点击实测；记录实测数值（token 值、进度条宽度、跳转 pathname）。
6. **交付说明**：改了哪些文件、用了哪些组件、新增样式几行、验证结论、未提交改动清单。

---

## 7. 提交前自检

命令：

```bash
pnpm lint:js     # eslint（0 error 视为通过）
pnpm lint:ui     # stylelint（阶段 A：仅告警）
pnpm lint:spec   # 页面红线扫描（src/views：:deep / .arco-* / 硬编码颜色 / 未用 container；异常页、纯跳转页在白名单内）
```

人工勾选：

- [ ] 页面根节点是 `.container`（单卡片用 `container-fill`）
- [ ] 有标题的页面用 `page-header`，没有自造 h1 / 面包屑（不需要标题的页面可以不放）
- [ ] 路由 `meta.locale` 指向语言包，菜单名字、排序、`activeMenu` 正确
- [ ] 骨架来自相似度最高的那个模板页（对比结论写进交付说明），没有组合拼装
- [ ] 每个视觉元素都能在第 4 节映射表里找到对应组件
- [ ] `scoped` 样式只有布局/尺寸，没有颜色、字体、圆角
- [ ] 没有 `:deep()`、没有 `.arco-*` 选择器、没有 `#hex` / `rgb()`
- [ ] 图表颜色取自 `getThemeColor`
- [ ] 亮色、暗色、1280 宽、窄屏均无溢出，关键交互点过
- [ ] 复用组件缺能力时改的是原组件，并在交付说明中列出

依赖与主题包升级的例外：

- 只升 `@arco-themes/vue-linear` 这类不改业务代码的依赖时，**不跑全量校验**（`lint:js` / `lint:ui` / `lint:spec` 都免），也不要求三档截图。做法是 `npm view` 比版本 → `pnpm add` → `diff` 新旧 `theme.less` 的关键 token；token 无变化即结束，有变化才重启 dev server 并抽查一页。
- 只改依赖版本时不必手动删 `node_modules/.vite`：Vite 比对 lockfile 后会自动重新预构建并整页 reload。

---

## 8. 检查工具现状

- **阶段 A（当前）**：`stylelint` 与 `check-ui-spec.mjs` 都只报告（`warning`），不阻断提交；`lint-staged` 对 `src/views/**/*.vue` 会跑规范扫描，但退出码为 0。扫描范围只含 `src/views`；`src/components/business/**` 的红线已在 `.stylelintrc.js` 中豁免。
- **阶段 B（待存量清理）**：对 `src/views/model/**`、`src/views/network/**` 把 `defaultSeverity` 提到 `error`，并让 `check-ui-spec.mjs --strict` 进入 `pre-commit`，届时违规直接失败。`src/components/business/**` 不纳入（红线已豁免）。
- 存量基线见 `docs/stylelint-baseline.md`。
