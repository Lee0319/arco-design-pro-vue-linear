/**
 * Theme import
 * 样式按需引入
 * https://github.com/arco-design/arco-plugins/blob/main/packages/plugin-vite-vue/README.md
 * https://arco.design/vue/docs/start
 */
import { vitePluginForArco } from '@arco-plugins/vite-vue';

export default function configArcoStyleImportPlugin() {
  const arcoResolverPlugin = vitePluginForArco({
    // 主题包由 Arco 风格配置平台导出
    // style 必须为 'css'，插件的 theme 参数只在该模式下生效
    style: 'css',
    theme: '@arco-themes/vue-linear',
  });
  return arcoResolverPlugin;
}
