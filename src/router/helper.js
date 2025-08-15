/*
 * @Author: guohaiyang 1517366319@qq.com
 * @Date: 2025-08-15 10:00:54
 * @LastEditors: guohaiyang 1517366319@qq.com
 * @LastEditTime: 2025-08-15 14:19:14
 * @FilePath: /gc-new_media/src/router/helper1.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */

import { routeAuthGuard } from "./auth";

// 创建路由
export function OceanCreateRouter(options) {
  const router = createRouter({
    ...(options || {})
  });

  return router;
}

/**
 * 将路由守卫包装为中间件
 */
export function defineMiddleware(options) {
  // 获取路由实例
  const { router } = options || {};

  // 添加路由守卫
  router.beforeEach(async (to, from, next) => {
    try {
      console.log("🚀 beforeEach 守卫触发:", { to, from });
      // 演示：基本的导航日志记录
      if (to.path && from.path) {
        console.log(`📍 导航: ${from.path} → ${to.path}`);
      }
      // 使用统一的认证守卫
      const result = await routeAuthGuard(to, next);

      // 记录认证检查结果
      console.log("[路由认证检查]", {
        to: to.path,
        from: from.path,
        allowed: result.allowed,
        reason: result.reason
      });
    } catch (error) {
      console.error("[路由中间件错误]", error);
      // 出错时阻止导航
      next(false);
    }
  });

  router.afterEach((to, from) => {
    try {
      // 记录路由跳转
      console.log("[路由已切换]", {
        to: to.path,
        from: from.path,
        timestamp: new Date().toISOString()
      });

      console.log("🎯 afterEach 钩子触发:", { to, from });

      // 演示：简单的页面切换记录
      if (to.path) {
        console.log(`📄 页面切换完成: ${to.path}`);
      }
    } catch (error) {
      console.error("[路由后置中间件错误]", error);
    }
  });
}
