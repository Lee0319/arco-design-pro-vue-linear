import { mergeConfig } from 'vite';
import baseConfig from './vite.config.base';
import configCompressPlugin from './plugin/compress';
import configVisualizerPlugin from './plugin/visualizer';
import configArcoResolverPlugin from './plugin/arcoResolver';
// 图片压缩依赖平台二进制（optipng/mozjpeg/pngquant 等），在 CI 上偶发下载失败导致构建中断；
// 对静态部署非必需，这里默认关闭。需要本地压缩图片时再取消下面注释即可。
// import configImageminPlugin from './plugin/imagemin';

export default mergeConfig(
  {
    mode: 'production',
    // GitHub Pages 项目站点挂载在 /<仓库名>/ 子路径下，需与仓库名保持一致；
    // 可通过环境变量 VITE_BASE_URL 覆盖（例如改了仓库名或绑定自定义域名时）。
    base: process.env.VITE_BASE_URL || '/arco-design-pro-vue-linear/',
    plugins: [
      configCompressPlugin('gzip'),
      configVisualizerPlugin(),
      configArcoResolverPlugin(),
      // configImageminPlugin(),
    ],
    build: {
      rollupOptions: {
        output: {
          manualChunks: {
            arco: ['@arco-design/web-vue'],
            chart: ['echarts', 'vue-echarts'],
            vue: ['vue', 'vue-router', 'pinia', '@vueuse/core', 'vue-i18n'],
          },
        },
      },
      chunkSizeWarningLimit: 2000,
    },
  },
  baseConfig
);
