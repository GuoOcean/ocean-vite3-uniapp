/*
 * @Author: guohaiyang 1517366319@qq.com
 * @Date: 2025-07-17 15:30:25
 * @LastEditors: guohaiyang 1517366319@qq.com
 * @LastEditTime: 2025-08-15 14:20:51
 * @FilePath: /mall-wechat/src/router/index.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { OceanCreateRouter, defineMiddleware } from "./helper";
// 导入路由
import { pages, subPackages } from "virtual:uni-pages";

// 生成路由
function generateRoutes() {
  const routes = pages.map((page) => {
    const newPath = `/${page.path}`;
    return { ...page, path: newPath };
  });
  if (subPackages && subPackages.length > 0) {
    subPackages.forEach((subPackage) => {
      const subRoutes = subPackage.pages.map((page) => {
        const newPath = `/${subPackage.root}/${page.path}`;
        return { ...page, path: newPath };
      });
      routes.push(...subRoutes);
    });
  }
  return routes;
}

console.log(generateRoutes(), "generateRoutes");

// 创建路由
const router = OceanCreateRouter({
  routes: generateRoutes()
});

// 配置路由守卫
defineMiddleware({ router });

async function setupRouter(app) {
  app.use(router);
}

export { router, setupRouter };
