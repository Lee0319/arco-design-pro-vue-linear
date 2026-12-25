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

**左侧菜单样式（页面框架基础配置）**：左侧菜单有三种外观，由全局配置 `menuVariant` 控制，页面不感知、不覆盖。

| 取值 | 名称 | 表现 |
| --- | --- | --- |
| `sidebar`（默认） | 贴边 | 侧栏贴左边缘，内容区紧挨侧栏 |
| `floating` | 浮动 | 侧栏变成带边框圆角的卡片，紧贴顶部导航栏下方，左、右、下各留 8px |
| `inset` | 内嵌 | 样式待定，当前表现与贴边相同 |

- 配置入口：顶部导航「页面配置」抽屉 →「内容区域」→「左侧栏样式」；改完是临时生效，点「复制配置」后替换到 `src/config/settings.json` 的 `menuVariant` 才长期生效。
- 实现只放在 `src/layout/default-layout.vue`（根节点类 `menu-<取值>`、侧栏定位、内容区让位）；新增取值时只改这一处、`settings.json` 默认值和 `src/locale/*/settings.ts` 文案。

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

### 2.1 怎么选模板：只选 1 个相似度最高的

**选定规则**：不按「名字像不像」选，按相似度打分；**只取总分最高的那一页，且只用这一页**作为骨架来源。

**允许「1 个骨架 + 借用模块」**：骨架只能来自选定的那 1 个模板；该模板缺少某种区块时，可以从其它模板页里**整块借用一个相似模块**嵌入进来。禁止的是「两套骨架混用」和「自己发明结构」。借来的模块要按原样使用（结构、容器、组件用法都照搬），不改它的内部样式，并在交付说明里写明来源模板路径。

| 维度 | 看什么 | 权重 | 严格程度 |
| --- | --- | --- | --- |
| 内容形态 | 指标 / 进度 / 表格 / 图表 / 列表 / 表单 / 图文，这几类的组合是否一致 | 高 | 严格 |
| 页面根结构 | 顶层容器类型（`.container` / `container-fill`）、是单卡片还是多区块 | 高 | 严格 |
| 区块容器 | 用不用 `.general-card`、是不是「父容器 + 子卡片网格」 | 中 | 严格 |
| 交互形态 | 筛选、页内 Tab、跳转、批量操作、行点击 | 中 | 严格 |
| 分栏方式、栅格段数 | 左右分栏 / 等分栅格、每段 24 栅格里怎么切 | — | **灵活，按内容需要定** |

执行要求：

1. 先列候选（同族优先：列表 / 表单 / 详情 / 看板 / 结果），按上表逐项比较，写明对比结论再动手。
2. 选中页的**顶层容器、卡片外壳、布局惯例照搬**；区块的数量、顺序与内容按业务增删——模板给的是骨架和容器，不是内容清单。
   分栏方式与栅格段数不要求一致——按内容的实际数量和疏密定，视觉上「差不多」即可；不需要为了贴模板把 3 张卡硬拆成左右分栏。
3. 选定的这 1 个模板承载不了某个区块时，处理顺序是：① 换一个更相似的模板；② 到其它模板页里找相似模块，整块嵌入当前模板的骨架里（允许拼装模块，不允许换骨架）；③ 做减法或向用户报告取舍。`src/views/base` 始终只读，不得为某个业务需求新增、修改或删除模板页。
   借用模块的三条底线：结构与该模块在原模板里的写法一致；不自造替代实现；不为了塞进来而改它的排版与样式（放不下就调整外层骨架的栅格段数，这不是样式覆盖）。
4. 页头、卡片外壳这类「每页都要」的东西，归属模板而不归属页面；页面里不要再出现为对齐而写的 padding。

已评估案例（单模板）：`model/overview` 只取 `/dashboard/workplace`（内容形态、多区块、`a-grid`、`a-card.general-card` 子卡全部命中）。落地后与模板的结构差异为 0：`.container` 直接子级放 `a-space`，区块与卡片外边缘贴 `.container` 左边界 228px，**页面不写任何对齐内边距**；页头可选；顶层等分栅格替代左右分栏，按本节规则不算偏差。

案例：`model/monitor-center` = 骨架取 `/list/search-table`（`container` → 单张 `general-card` → 页头 + 筛选 + 表格），「指标卡网格」这一模块从 `/dashboard/workplace` 借用（`a-grid` + `a-card.general-card` 子卡），整块嵌入同一张卡里作为筛选与表格之间的区块。骨架只有一个，模块可以借，页面结构仍然是 `search-table` 的。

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
| `table-toolbar` | 表格工具栏：左侧 `#title` 插槽（默认「表格标题」），右侧固定刷新 / 密度 / 列设置三个图标，业务按钮（导入、新建等）由 `#actions` 插槽追加在图标之前；组件不再内置导入与新建，`total` 由页面在自己的 `#title` 里拼 |
| `card-wrap` | 卡片壳（骨架屏 + 图标 + 标题 + 内容） |
| `quality-inspection` / `rules-preset` | 卡片栅格列表 |
| `the-service` | 服务入口卡 |

**hooks**：`useChartOption` + `getThemeColor`（`src/hooks/chart-option.ts`，图表配色跟随主题/暗色）、`useResponsive`、`useLoading`

组件缺能力时：**给原组件加通用 prop / 插槽**，在交付说明里写清改了哪些能力；不复制组件、不在页面里局部 hack。

组件级文案放 `src/components/business/locale/{zh-CN,en-US}.ts`，在 `src/locale/*` 里合并，不占用某个页面的语言包。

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

1. **对齐**：确认入口（子系统 / 路由 / 菜单位置）、模板页（按 2.1 打分选 **1 个**最高分页，写明对比结论、相对模板要增删哪些区块、借用的模块及其来源模板路径）、元素→组件清单。原型图只取布局与内容元素，不取视觉样式；模板承载不了的区块按 2.1 第 3 条整块借用，**不拼第二套骨架**。
2. **骨架**：路由 + 语言包 + `.container` + `page-header`，先跑通空页。
3. **数据层**：页面目录下 `mock.ts`，数值用 `number`（`a-statistic` 不接受字符串）；格式化放组件 `precision` / `show-group-separator`。
4. **组件拼装**：按第 4 节映射表填空，能用组件就不写 `div`。组件现有的 props/插槽表达不了需求时，**改原组件加通用 prop / 插槽**（默认值保持向后兼容并在交付说明里列出），不要在页面里把组件的某块能力重写一遍——工具栏、查询条、列设置、分页、状态标签这类已成型的块尤其不许自造。
5. **验证**：只有**新建页面**这一轮跑全量——`pnpm lint:js` / `pnpm lint:ui` / `pnpm lint:spec` + 亮色 / 暗色 / 1280 宽三档截图 + 关键交互真点击实测，记录实测数值（token 值、进度条宽度、跳转 pathname）。页面建好之后的**调整、微修不属于这一步**（见 7 的增量验证），只针对改动的文件做定向校验。
6. **交付说明**：改了哪些文件、用了哪些组件、新增样式几行、验证结论、未提交改动清单。

---

## 7. 提交前自检

按改动性质选检查力度：

| 改动性质 | 需要做的事 |
| --- | --- |
| **新建页面**（新路由 / 新页面目录） | 全量：`pnpm lint:js` + `lint:ui` + `lint:spec`，亮色 / 暗色 / 1280 三档截图，关键交互点过，逐条走下面的勾选清单 |
| **既有页面调整**（改布局、改文案、换组件、补插槽、样式微调） | 增量：只对改动文件跑 `node_modules/.bin/eslint --cache <file>` + `node scripts/check-ui-spec.mjs <file>`；渲染改了什么就看什么（必要时对受影响的一档宽度截图或取一次几何值），不跑全量、不要求三档 |
| **纯文案 / 类名 / 间距类改动** | 最轻：只跑改动文件的 eslint（+ spec 扫描），**跳过浏览器实测**，交付说明里写明「未做渲染实测」 |
| **只动共享组件**（`src/components/business/**`） | 增量：eslint 改动文件 + 打开**每一个引用它的页面**确认默认表现没变（有插槽改动时连同插槽分支一起看） |
| **只升依赖 / 主题包** | 见下面的例外条款，不跑全量校验 |

全量命令（仅新建页面时执行）：

```bash
pnpm lint:js     # eslint（0 error 视为通过）
pnpm lint:ui     # stylelint（阶段 A：仅告警）
pnpm lint:spec   # 页面红线扫描（src/views：:deep / .arco-* / 硬编码颜色 / 未用 container；异常页、纯跳转页在白名单内）
```

执行节奏（避免把时间花在重复开销上）：

- 一轮内把相关改动全部落完，再跑一次静态检查、一次浏览器脚本；不「改一处验一处」。
- 浏览器验证只起一个 Chrome 实例：一次登录后在同一会话里切宽度、切页面、点交互，截图直接出 jpeg。
- 等待页面就绪用轮询元素/数值，不用固定 sleep。
- 同类微修可以攒成一批做完，一次汇总交付；合并的是验证与汇报，不是改动范围。
- 改代码前先 `Grep` 拿到行号，再按行段 `Read`，不整文件通读（大页面一次全读既慢又容易抓错上下文）。

人工勾选清单（新建页面时逐条走；调整既有页面时只走与本次改动相关的那几条）：

- [ ] 页面根节点是 `.container`（单卡片用 `container-fill`）
- [ ] 有标题的页面用 `page-header`，没有自造 h1 / 面包屑（不需要标题的页面可以不放）
- [ ] 路由 `meta.locale` 指向语言包，菜单名字、排序、`activeMenu` 正确
- [ ] 骨架只来自 1 个模板页（相似度最高）；缺的区块是从其它模板页整块借的，交付说明里写了来源，没有自造实现、没有换骨架、没有两套骨架混用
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
