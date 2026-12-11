# 样式规范基线（阶段 A）

生成时间：2026-12-11（规则收窄 + model/network 清零 + base 三处颜色处理 + 异常页白名单后重算）
统计命令：

```bash
npx stylelint "src/**/*.{vue,less,css}" -f json
node scripts/check-ui-spec.mjs
```

当前策略：`defaultSeverity: 'warning'`，只报告、不阻断。

**豁免与口径说明**

- `src/components/business/**`：样式覆盖经确认，红线规则置 `null`，只保留格式类检查。
- 颜色红线只在**带数字字面量**时判定：`rgb(var(--primary-6))`、`rgba(var(--primary-6), 0.1)` 属正常 token 用法，不算违规（`declaration-property-value-disallowed-list` 用 `/rgba?\(\s*[0-9]/` 判定）。

---

## 1. 总体数字

| 指标 | 数值 |
| --- | --- |
| stylelint 告警总数 | 359 |
| 涉及文件 | 71 |
| 其中「页面样式红线」类 | 139 |
| 「格式/写法」类 | 220 |

`check-ui-spec.mjs`（只扫 `src/views`）：命中 **78 处 / 32 个文件**。

---

## 2. 按规则

| 规则 | 次数 | 说明 |
| --- | --- | --- |
| `rule-empty-line-before` | 116 | 格式类，`--fix` 可修 |
| `selector-pseudo-class-disallowed-list`（`:deep`） | 70 | **红线**：穿透改组件样式 |
| `order/properties-order` | 64 | 格式类，`--fix` 可修 |
| `selector-disallowed-list`（`.arco-*`） | 64 | **红线**：直接改组件类名 |
| `no-empty-source` | 13 | 空 `<style>` 块，删除即可 |
| `shorthand-property-no-redundant-values` | 12 | 格式类 |
| `color-no-hex` | 3 | **红线**：硬编码十六进制色（剩余在 `layout` 与 `assets`） |
| `declaration-property-value-disallowed-list` | 2 | **红线**：字面量 `rgba(57, 77, 115, 0.1)` |
| 其他（`selector-class-pattern`、`no-duplicate-selectors` 等） | 15 | 逐文件看 |

---

## 3. 按目录

| 目录 | 告警 | 文件数 | 备注 |
| --- | --- | --- | --- |
| `src/views/model` | **0** | — | 已清零，可开 `error` |
| `src/views/network` | **0** | — | 已清零，可开 `error` |
| `src/views/base`（基础页面模板） | 183 | 51 | 官方模板自带覆盖，优先级最低 |
| `src/components`（除 business） | 83 | 9 | `message-box`、`navbar`、`tab-bar` 等框架组件 |
| `src/assets` | 50 | 2 | `global.less` 里的全局类，部分是有意为之 |
| `src/components/business` | 35 | 7 | 红线已豁免，仅剩格式类 |
| `src/layout` | 8 | 2 | 布局层，谨慎 |

---

## 4. 违规最集中的文件

| 告警 | 文件 |
| --- | --- |
| 48 | `src/assets/style/global.less` |
| 22 | `src/components/message-box/list.vue` |
| 18 | `src/views/base/dashboard/workplace/index.vue` |
| 15 | `src/components/business/card-wrap.vue`（红线已豁免） |
| 13 | `src/components/navbar/index.vue` |
| 12 | `src/views/base/list/card/index.vue` |
| 12 | `src/views/base/visualization/data-analysis/components/chain-item.vue` |
| 11 | `src/components/tab-bar/tab-item.vue` |

---

## 5. 页面红线明细（`node scripts/check-ui-spec.mjs`）

| 规则 | 处数 |
| --- | --- |
| `deep-selector`（`:deep` / `::v-deep`） | 53 |
| `arco-selector`（指向 `.arco-*`） | 25 |
| `hardcoded-color`（`#hex` / 字面量 `rgb()`） | **0** |
| `page-root-container`（页面根节点未用 `.container`） | **0** |

页面根节点检查：`base/not-found`、`base/redirect` 属于「不需要滚动容器」的页面，已加入 `check-ui-spec.mjs` 的 `PAGE_ROOT_EXEMPT` 白名单。

`src/views` 下的硬编码颜色已清零：`#e8f3ff` 统一换成 `rgb(var(--arcoblue-1))`（workplace 快捷入口 hover 底、user/setting 头像上传按钮底）；登录页品牌渐变 `#1d2129 → #00308f` 在主题里无等价 token，保留原值并加 `stylelint-disable-next-line` 行内豁免，扫描脚本同样识别该注释。

---

## 6. 清理顺序

1. ~~`src/views/model/**`、`src/views/network/**`~~ —— 已完成，两个目录 stylelint 与 spec 均为 0。
2. **基础页面模板**：`src/views/base` 的 187 条里，只清理「复制到新页面时必然继承」的写法（页面级 `:deep`、页面级 hex），模板本体保持现状。
3. **全局与布局**（`src/assets`、`src/layout`）：单独评估，`global.less` 里对 `.arco-*` 的规则要逐条判断是「全局修正」还是「历史补丁」。
4. **业务组件不再作为清理目标**：`src/components/business/**` 的红线已按确认豁免；页面复用时只调用其能力，不照抄其覆盖写法。

阶段 B 的判定：`pnpm lint:ui` 在目标目录 0 告警 → 在 `.stylelintrc.js` 的 `overrides` 中对该目录启用 `defaultSeverity: 'error'`，并让 `pre-commit` 跑 `node scripts/check-ui-spec.mjs --strict`。

---

## 7. 已知的格式类噪音

`rule-empty-line-before`（116）和 `order/properties-order`（64）是历史格式问题，`stylelint --fix` 可自动修复，但会产生大面积 diff。阶段 A 不在 `lint-staged` 里启用 `--fix`，避免无关改动混进业务提交。
