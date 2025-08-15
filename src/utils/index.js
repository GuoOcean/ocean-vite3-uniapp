/*
 * @Author: guohaiyang 1517366319@qq.com
 * @Date: 2025-07-18 19:03:44
 * @LastEditors: guohaiyang 1517366319@qq.com
 * @LastEditTime: 2025-07-19 20:09:46
 * @FilePath: /mall-wechat/src/utils/index.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
/**
 * 工具函数统一入口文件
 *
 * 自动导入 modules 目录下的所有工具函数模块
 * 提供统一的工具函数调用入口
 *
 * @author guohaiyang 1517366319@qq.com
 * @description 工具函数模块的统一管理和导出
 */

// ===== 导入存储工具 =====
export { default as storage } from "./storage.js";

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

// ===== 自动导入所有工具函数模块 =====
const utils = modulesHandle(import.meta.glob("./modules/**/*.js", { eager: true }));

/**
 * 获取所有工具函数
 *
 * @returns {Object} 所有工具函数的集合
 *
 * @example
 * // 在组件中使用
 * const utils = useUtils()
 * utils.getCurrentPath()
 * utils.getLocalImageUrl('tabbar/home_i_yes.png')
 */
export const useUtils = () => utils;

// ===== 具名导出所有工具函数（保持向后兼容） =====
// 手动导出主要函数以支持 ES6 导入
export const { getCurrentPath, getLocalImageUrl, getTabbarIconUrl, getTabbarIconUrls } = utils;

// ===== 默认导出所有工具函数 =====
export default utils;
