/*
 * @Author: guohaiyang 1517366319@qq.com
 * @Date: 2025-07-18 09:57:20
 * @LastEditors: guohaiyang 1517366319@qq.com
 * @LastEditTime: 2025-08-15 17:30:18
 * @FilePath: /mall-wechat/src/api/index.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
/**
 * API 统一入口文件
 *
 * 自动导入 modules 目录下的所有 API 模块
 * 提供统一的 API 调用入口和 HTTP 方法
 *
 * @author guohaiyang 1517366319@qq.com
 * @description API 模块的统一管理和导出
 */

// ===== 导入 HTTP 方法 =====
export { get, post, put, del } from "./config/serviceHttps";
export { request } from "./request";

/**
 * 模块化方式处理 modules 文件夹下的所有 js 文件
 *
 * @param {Object} moduleContext - 模块内容集合
 * @returns {Object} 合并后的 modules 集合
 */
const modulesHandle = (moduleContext = {}) => {
  if (!Object.keys(moduleContext).length) return {};

  const modules = {};
  Object.keys(moduleContext).forEach((modulePath) => {
    const moduleExports = moduleContext[modulePath];

    // 处理默认导出
    if (moduleExports.default) {
      for (const key in moduleExports.default) {
        modules[key] = moduleExports.default[key];
      }
    }

    // 处理命名导出
    Object.keys(moduleExports).forEach((exportName) => {
      if (exportName !== "default") {
        modules[exportName] = moduleExports[exportName];
      }
    });
  });

  return modules;
};

// ===== 自动导入所有 API 模块 =====
const apis = modulesHandle(import.meta.glob("./modules/**/*.js", { eager: true }));

/**
 * 获取所有 API 接口
 *
 * @returns {Object} 所有 API 接口的集合
 *
 * @example
 * // 在组件中使用
 * const apis = useRequest()
 * apis.getUserList({ page: 1, size: 10 })
 */
export const useRequest = () => apis;

// ===== 默认导出所有 API =====
export default apis;
