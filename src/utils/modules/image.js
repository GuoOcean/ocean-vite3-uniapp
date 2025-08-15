/**
 * 图片资源相关工具函数
 *
 * @author guohaiyang 1517366319@qq.com
 * @description 提供图片资源处理相关的工具函数
 */

/**
 * 动态导入本地图片资源
 * 根据不同的运行环境（H5、小程序、APP等）返回正确的图片路径
 * @param {string} imagePath - 相对于 src/static 的图片路径，如 'tabbar/home_i_yes.png'
 * @returns {string} 图片的完整路径
 */
export function getLocalImageUrl(imagePath) {
  // 确保路径以 / 开头
  const normalizedPath = imagePath.startsWith("/") ? imagePath : `/${imagePath}`;

  // 根据运行环境返回不同的路径
  // 在实际构建时，uni-app 会根据目标平台处理条件编译
  const basePath = "/static"; // 默认路径（小程序、APP等）

  // #ifdef H5
  // basePath = "/src/static"; // H5 环境特殊路径
  // #endif

  return `${basePath}${normalizedPath}`;
}

/**
 * 获取 tabbar 图标的本地图片路径
 * @param {string} iconName - 图标名称，如 'home', 'category' 等
 * @param {boolean} isActive - 是否为激活状态
 * @returns {string} 图片的完整路径
 */
export function getTabbarIconUrl(iconName, isActive = false) {
  const suffix = isActive ? "_i_yes.png" : "_i_no.png";
  const imagePath = `tabbar/${iconName}${suffix}`;
  return getLocalImageUrl(imagePath);
}

/**
 * 批量获取 tabbar 图标的激活和非激活状态图片路径
 * @param {string} iconName - 图标名称
 * @returns {Object} 包含 activeImage 和 inactiveImage 的对象
 */
export function getTabbarIconUrls(iconName) {
  return {
    activeImage: getTabbarIconUrl(iconName, true),
    inactiveImage: getTabbarIconUrl(iconName, false)
  };
}
