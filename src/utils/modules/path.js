/**
 * 路径相关工具函数
 *
 * @author guohaiyang 1517366319@qq.com
 * @description 提供路径处理相关的工具函数
 */

/**
 * 获取当前页面路径
 * @returns {string} 当前页面路径
 */
export function getCurrentPath() {
  const pages = getCurrentPages();
  const currentPage = pages[pages.length - 1];
  return currentPage.route || "";
}
