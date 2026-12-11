/**
 * 样式规范检查
 *
 * 阶段 A：只报告、不阻断（defaultSeverity = 'warning'）。
 * - 不写自定义样式：禁用 :deep()、禁用指向组件类的选择器、禁用硬编码颜色
 * - 颜色/圆角/边框/字号一律使用主题 token（--color-*、--primary-* 等）
 *
 * 刻意不 extends 'stylelint-config-recommended-vue'：
 * 该包 1.6.x 依赖 stylelint-config-html@2（要求 stylelint >= 16），
 * 与本仓库 stylelint 14 不兼容，vue / less 语法改由 overrides 显式指定。
 */
module.exports = {
  extends: [
    'stylelint-config-standard',
    'stylelint-config-rational-order',
    'stylelint-config-prettier',
  ],
  defaultSeverity: 'warning',
  plugins: ['stylelint-order'],
  rules: {
    'at-rule-no-unknown': [
      true,
      {
        ignoreAtRules: ['plugin'],
      },
    ],
    'rule-empty-line-before': [
      'always',
      {
        except: ['after-single-line-comment', 'first-nested'],
      },
    ],
    // 允许 :deep() 被解析，但下面会把它判为违规
    'selector-pseudo-class-no-unknown': [
      true,
      {
        ignorePseudoClasses: ['deep'],
      },
    ],
    // —— 页面样式红线（阶段 A 仅告警）——
    // 1. 不允许 :deep() / ::v-deep 穿透修改组件内部样式
    'selector-pseudo-class-disallowed-list': ['deep'],
    'selector-pseudo-element-disallowed-list': ['v-deep'],
    // 2. 不允许页面选择器直接指向 Arco 组件类名（等价于改主题包组件样式）
    'selector-disallowed-list': ['/^\\.arco-/', '/\\s\\.arco-/'],
    // 3. 不允许硬编码颜色，颜色只能来自 token
    //    Arco 的 token 是 "20,75,255" 形式的三元组，rgb(var(--primary-6)) 是标准消费方式，
    //    因此只在参数出现数字字面量时才判定为硬编码。
    'color-no-hex': true,
    'color-named': 'never',
    'declaration-property-value-disallowed-list': {
      '/.*/': [/rgba?\(\s*[0-9]/, /hsla?\(\s*[0-9]/],
    },
    // Arco token 的透明度写法为 rgba(var(--x), a)，与 modern notation 规则冲突，关闭
    'color-function-notation': null,
  },
  overrides: [
    {
      files: ['**/*.vue'],
      customSyntax: 'postcss-html',
    },
    {
      files: ['**/*.less'],
      customSyntax: 'postcss-less',
    },
    {
      // 业务组件（src/components/business）的样式覆盖是经确认的既定实现，
      // 这里豁免红线规则，只保留格式类检查；页面仍受红线约束。
      files: ['src/components/business/**'],
      rules: {
        'selector-pseudo-class-disallowed-list': null,
        'selector-pseudo-element-disallowed-list': null,
        'selector-disallowed-list': null,
        'color-no-hex': null,
        'color-named': null,
        'function-disallowed-list': null,
      },
    },
  ],
};
