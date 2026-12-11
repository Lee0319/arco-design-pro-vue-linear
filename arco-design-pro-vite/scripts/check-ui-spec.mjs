#!/usr/bin/env node
/**
 * UI 规范检查（阶段 A：只报告，不阻断）
 *
 * 检查 src/views 下的页面：
 * - :deep() / ::v-deep 穿透组件样式
 * - 页面选择器指向 .arco-* 组件类名
 * - 硬编码颜色（#hex / 带数字字面量的 rgb() / hsl()；rgb(var(--x)) 属正常 token 用法）
 * - 页面根节点未使用 .container
 *
 * 支持 stylelint 行内豁免：上一行写 /* stylelint-disable-next-line *\/ 的行跳过检查。
 *
 * src/components/business 的样式覆盖是经确认的既定实现，不在检查范围内。
 *
 * 用法：
 *   node scripts/check-ui-spec.mjs            # 扫描默认目录，命中只告警
 *   node scripts/check-ui-spec.mjs --strict   # 命中即退出码 1（阶段 B 用）
 *   node scripts/check-ui-spec.mjs <files...> # lint-staged 传入的暂存文件
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const SCAN_DIRS = ['src/views'];
const FILE_EXT = new Set(['.vue', '.less', '.css']);
const STRICT = process.argv.includes('--strict');
const fileArgs = process.argv
  .slice(2)
  .filter((arg) => !arg.startsWith('--'))
  .map((arg) => path.resolve(ROOT, arg));

/** 不需要 .container 的页面：异常页、纯跳转页（无滚动内容、无卡片） */
const PAGE_ROOT_EXEMPT = new Set([
  'src/views/base/not-found/index.vue',
  'src/views/base/redirect/index.vue',
]);

const STYLE_RULES = [
  {
    id: 'deep-selector',
    test: /:deep\(|::v-deep|\bv-deep\b/,
    message: '禁止 :deep() / ::v-deep 穿透组件样式',
  },
  {
    id: 'arco-selector',
    test: /(^|[\s,>+~[])\.arco-/,
    message: '禁止页面选择器指向 .arco-* 组件类名',
  },
  {
    id: 'hardcoded-color',
    test: /#[0-9a-fA-F]{3,8}\b|\brgba?\(\s*[0-9]|\bhsla?\(\s*[0-9]/,
    message: '禁止硬编码颜色，颜色请使用主题 token',
  },
];

function walk(dir) {
  const abs = path.resolve(ROOT, dir);
  if (!fs.existsSync(abs)) return [];
  return fs.readdirSync(abs, { withFileTypes: true }).flatMap((entry) => {
    const child = path.join(dir, entry.name);
    if (entry.isDirectory()) return walk(child);
    return FILE_EXT.has(path.extname(entry.name)) ? [child] : [];
  });
}

function collectFiles() {
  const fromArgs = fileArgs.filter(
    (file) => fs.existsSync(file) && FILE_EXT.has(path.extname(file))
  );
  if (fromArgs.length) return fromArgs.map((file) => path.relative(ROOT, file));
  return SCAN_DIRS.flatMap(walk).sort();
}

/** 抽出 <style> 块，返回带真实行号的行数组 */
function styleLines(content, ext) {
  if (ext !== '.vue') return content.split('\n').map((text, i) => [i + 1, text]);
  const lines = content.split('\n');
  const result = [];
  let inside = false;
  lines.forEach((text, i) => {
    if (/^\s*<style[\s>]/.test(text)) {
      inside = true;
      return;
    }
    if (/^\s*<\/style>/.test(text)) {
      inside = false;
      return;
    }
    if (inside) result.push([i + 1, text]);
  });
  return result;
}

function isComment(text) {
  const trimmed = text.trim();
  return trimmed.startsWith('//') || trimmed.startsWith('*') || trimmed.startsWith('/*');
}

function isPageRoot(file) {
  const normalized = file.split(path.sep).join('/');
  return (
    normalized.startsWith('src/views/') &&
    normalized.endsWith('/index.vue') &&
    !normalized.includes('/components/')
  );
}

const findings = [];
for (const file of collectFiles()) {
  const content = fs.readFileSync(file, 'utf8');
  const ext = path.extname(file);

  const lines = styleLines(content, ext);
  // 行内豁免：stylelint-disable-next-line 的下一行不检查
  const skipped = new Set();
  lines.forEach(([lineNo, text], i) => {
    if (!/stylelint-disable-next-line/.test(text)) return;
    for (let j = i + 1; j < lines.length; j += 1) {
      if (lines[j][1].trim()) {
        skipped.add(lines[j][0]);
        break;
      }
    }
  });

  for (const [lineNo, text] of lines) {
    if (isComment(text) || skipped.has(lineNo)) continue;
    for (const rule of STYLE_RULES) {
      if (!rule.test.test(text)) continue;
      // :deep(.arco-card) 只报一次，避免重复
      if (rule.id === 'arco-selector' && STYLE_RULES[0].test.test(text)) continue;
      findings.push({ file, line: lineNo, rule: rule.id, message: rule.message });
    }
  }

  const normalized = file.split(path.sep).join('/');
  if (
    isPageRoot(file) &&
    !PAGE_ROOT_EXEMPT.has(normalized) &&
    !/<div[^>]*class="[^"]*\bcontainer\b/.test(content)
  ) {
    findings.push({
      file,
      line: 1,
      rule: 'page-root-container',
      message: '页面根节点请使用 <div class="container"> 或 container container-fill',
    });
  }
}

const byRule = findings.reduce((acc, item) => {
  acc[item.rule] = acc[item.rule] || { message: item.message, items: [] };
  acc[item.rule].items.push(item);
  return acc;
}, {});

const fileCount = new Set(findings.map((item) => item.file)).size;
const scope = fileArgs.length
  ? `传入文件 ${collectFiles().length} 个`
  : `扫描目录：${SCAN_DIRS.join('、')}`;
console.log(`\nUI 规范检查（阶段 A：仅报告）`);
console.log(scope);
console.log(`命中 ${findings.length} 处，涉及 ${fileCount} 个文件\n`);

for (const [rule, group] of Object.entries(byRule)) {
  console.log(`[${rule}] ${group.items.length} 处 — ${group.message}`);
  group.items.slice(0, 8).forEach((item) => {
    console.log(`  ${item.file}:${item.line}`);
  });
  if (group.items.length > 8) console.log(`  …另有 ${group.items.length - 8} 处`);
  console.log('');
}

if (!findings.length) console.log('未发现违规。');

if (STRICT && findings.length) process.exit(1);
