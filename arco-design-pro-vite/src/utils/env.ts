// 纯前端演示项目，无真实后端，数据由 mockjs 本地拦截提供；
// 生产构建（如 GitHub Pages）同样需要启用 mock，否则接口会落到静态服务器返回 405。
// 将来接入真实后端时，可改为 import.meta.env.MODE !== 'production' 或用环境变量控制。
const debug = true;

export default debug;
