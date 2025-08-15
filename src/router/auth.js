/**
 * 统一认证工具模块
 *
 * 统一处理所有认证相关的逻辑，包括：
 * - 用户登录状态检查
 * - 统一的登录引导
 * - 认证错误处理
 * - 用户交互确认
 *
 * @description 统一的认证处理工具，避免逻辑分散
 */

import { useGlobalMessage } from "@/composables/useGlobalMessage";
import { router } from "@/router";

// ================================
// 配置常量
// ================================

/**
 * 认证相关的常量配置
 */
const AUTH_CONFIG = {
  // 登录页面路径
  LOGIN_PAGE: "/pages/login/index",

  // 消息提示配置
  MESSAGES: {
    LOGIN_REQUIRED: "请先登录",
    LOGIN_EXPIRED: "登录已过期，请重新登录",
    LOGIN_CONFIRM: "确认",
    LOGIN_CANCEL: "取消",
    UNAUTHORIZED: "无访问权限，请登录",
    NETWORK_ERROR: "网络错误，请稍后重试"
  }
};

// ================================
// 工具函数
// ================================

// 延迟获取store实例，避免循环依赖
const getUserStore = () => useOutsideUserStore();

/**
 * 获取当前页面的完整路径
 * 用于构建准确的重定向URL
 *
 * @returns {string} 当前页面的完整路径
 */
export function getCurrentPagePath() {
  try {
    const pages = getCurrentPages();
    if (pages.length === 0) return "/pages/index/index";

    const currentPage = pages[pages.length - 1];
    const route = currentPage.route;
    const options = currentPage.options;

    // 构建完整路径
    let fullPath = `/${route}`;

    // 添加查询参数
    if (options && Object.keys(options).length > 0) {
      const queryString = Object.entries(options)
        .filter(([key, value]) => value !== undefined && value !== null && value !== "")
        .map(([key, value]) => `${key}=${encodeURIComponent(value)}`)
        .join("&");

      if (queryString) {
        fullPath += `?${queryString}`;
      }
    }

    console.log("[获取当前页面路径]", {
      route,
      options,
      fullPath
    });

    return fullPath;
  } catch (error) {
    console.error("[获取当前页面路径错误]", error);
    return "/pages/index/index";
  }
}

/**
 * 获取当前页面路径
 * 用于错误处理时记录上下文信息
 *
 * @returns {string} 当前页面路径
 */
export const getCurrentPageUrl = () => {
  return getCurrentPagePath();
};

// ================================
// 核心认证函数
// ================================

/**
 * 检查用户登录状态
 *
 * @returns {boolean} 是否已登录
 */
export function checkAuthStatus() {
  // 使用storeToRefs保持响应式状态
  const { token } = storeToRefs(getUserStore());
  return token.value && typeof token.value === "string" && token.value.trim() !== "";
}

/**
 * 处理认证失败的情况
 * 统一的认证失败处理逻辑
 *
 * @param {Object} options 配置选项
 * @param {string} options.reason 失败原因 ('expired' | 'required' | 'unauthorized')
 * @param {string} options.redirectUrl 登录成功后的重定向地址
 * @param {Function} options.callback 处理完成后的回调
 * @returns {Promise} 处理结果
 */
export async function handleAuthFailure(options = {}) {
  const { reason = "required", redirectUrl = null, callback = null } = options;

  // 清除可能已过期的认证信息
  if (reason === "expired") {
    const { clearAuthData } = getUserStore();
    clearAuthData();
  }

  // 根据失败原因选择提示内容
  let content;
  switch (reason) {
    case "expired":
      content = AUTH_CONFIG.MESSAGES.LOGIN_EXPIRED;
      break;
    case "unauthorized":
      content = AUTH_CONFIG.MESSAGES.UNAUTHORIZED;
      break;
    default:
      content = AUTH_CONFIG.MESSAGES.LOGIN_REQUIRED;
  }

  // 显示登录确认弹窗
  const result = await showLoginModal({
    content,
    redirectUrl,
    onCancel: () => {
      console.log("[路由认证已取消]", "用户点击取消");
    },
    onConfirm: (loginRoute) => {
      console.log("[路由认证已确认]", "跳转到登陆页面");
      router.push(loginRoute); // 跳转到登录页接收重定向参数
    }
  });

  return result;
}

/**
 * 处理 API 请求的认证错误
 * 专门处理接口返回的认证相关错误
 *
 * @param {Object} error 错误对象
 * @param {Object} options 配置选项
 * @returns {Promise} 处理结果
 */
export async function handleApiAuthError(error, options = {}) {
  const { currentUrl = null, showError = true } = options;

  console.error("[认证错误]", error);

  // 根据错误状态码确定失败原因
  const status = error.response?.status;
  const businessCode = error.response?.data?.code;

  let reason;
  if (status == 401 || businessCode == "401" || businessCode == "400001004") {
    reason = "expired"; // Token过期或无效
  } else {
    reason = "unauthorized"; // 其他认证相关错误
  }

  // 处理认证失败
  return await handleAuthFailure({
    reason,
    redirectUrl: currentUrl
  });
}

// ================================
// UI 交互函数
// ================================

/**
 * 显示登录确认弹窗
 * 统一的用户交互逻辑
 *
 * @param {Object} options 配置选项
 * @param {string} options.title 弹窗标题
 * @param {string} options.content 弹窗内容
 * @param {string} options.redirectUrl 登录成功后的重定向地址
 * @param {Function} options.onCancel 取消时的回调
 * @param {Function} options.onConfirm 确认时的回调
 * @returns {Promise} 用户选择的结果
 */
export function showLoginModal(options = {}) {
  const {
    title = "提示",
    content = AUTH_CONFIG.MESSAGES.LOGIN_REQUIRED,
    redirectUrl = null,
    onCancel = null,
    onConfirm = null
  } = options;

  return new Promise((resolve, reject) => {
    // 获取全局消息组件实例
    const { confirm } = useGlobalMessage();

    console.log("[登录弹窗重定向]", {
      originalUrl: redirectUrl,
      title,
      content
    });

    // 使用自定义确认框
    confirm({
      title,
      msg: content,
      confirmButtonText: AUTH_CONFIG.MESSAGES.LOGIN_CONFIRM,
      cancelButtonText: AUTH_CONFIG.MESSAGES.LOGIN_CANCEL,
      success: () => {
        // 用户确认登录
        // 构建登录页的路由对象
        const loginRoute = {
          path: AUTH_CONFIG.LOGIN_PAGE,
          query: redirectUrl ? { redirect: encodeURIComponent(redirectUrl) } : {}
        };
        console.log("[登录弹窗已确认]", loginRoute);
        resolve();
        // 执行确认回调
        if (typeof onConfirm === "function") {
          onConfirm(loginRoute);
        }
      },
      fail() {
        console.log("❌ 用户取消访问，阻止导航");
        reject(new Error("用户取消访问"));
        if (typeof onCancel === "function") {
          onCancel();
        }
      }
    });
  });
}

// ================================
// 导航函数
// ================================

/**
 * 通用登录跳转函数
 * 供手动登录按钮使用，自动添加重定向参数
 *
 * @param {string} redirectUrl 可选的重定向地址，默认为当前页面
 * @param {Object} options 跳转选项
 * @param {Object} options.query 额外的查询参数
 * @param {string} options.method 跳转方法 'push' | 'replace' | 'reLaunch'，默认 'push'
 * @returns {Promise<any>} 跳转结果的 Promise
 */
export function navigateToLogin(redirectUrl = null, options = {}) {
  const { query = {}, method = "push" } = options;

  // 如果没有指定重定向地址，获取当前页面路径
  const targetRedirectUrl = redirectUrl || getCurrentPagePath();

  // 构建登录页的路由对象
  const loginRoute = {
    path: AUTH_CONFIG.LOGIN_PAGE,
    query: {
      redirect: encodeURIComponent(targetRedirectUrl),
      ...query // 合并额外的查询参数
    }
  };

  console.log("[导航到登录页]", {
    targetRedirectUrl,
    loginRoute,
    method,
    options
  });

  // 跳转登录页
  router[method](loginRoute);
}

/**
 * 便捷的登录跳转函数
 * 从指定的 Tabbar 页面跳转到登录
 *
 * @param {string} tabbarPath Tabbar 页面路径
 */
export function navigateToLoginFromTabbar(tabbarPath) {
  return navigateToLogin(tabbarPath);
}

// ================================
// 路由处理函数
// ================================

/**
 * 路由守卫辅助函数
 * 用于路由拦截时的认证检查
 *
 * @param {Object} to 目标路由
 * @param {Function} next 路由继续函数
 * @returns {Promise} 处理结果
 */
export async function routeAuthGuard(to, next) {
  // 获取路由元信息
  const requiresAuth = to.meta?.requiresAuth;

  // 如果路由不需要认证，直接放行
  if (!requiresAuth) {
    next();
    return { allowed: true, reason: "no_auth_required" };
  }

  // 检查登录状态
  if (checkAuthStatus()) {
    // 如果用户已登录，直接放行
    next();
    return { allowed: true, reason: "authenticated" };
  }

  // 构建重定向URL
  let redirectUrl = to.fullPath || to.path;

  // 如果有query参数，手动构建完整URL
  if (to.query && Object.keys(to.query).length > 0) {
    const queryString = Object.entries(to.query)
      .map(([key, value]) => `${key}=${encodeURIComponent(value)}`)
      .join("&");
    redirectUrl = `${to.path}?${queryString}`;
  }

  console.log("[路由认证守卫]", {
    path: to.path,
    fullPath: to.fullPath,
    query: to.query,
    constructedRedirectUrl: redirectUrl,
    requiresAuth
  });

  // 用户未登录，显示登录确认
  const result = await showLoginModal({
    content: AUTH_CONFIG.MESSAGES.LOGIN_REQUIRED,
    redirectUrl,
    onConfirm: (loginRoute) => {
      console.log("[路由认证已确认]", "用户确认登录");
      // 用户确认登录，跳转到登录页
      next(loginRoute); // 跳转到登录页接收重定向参数
    },
    onCancel: () => {
      console.log("[路由认证已取消]", "用户取消登录");
      // 用户取消，阻止导航
      next(false);
    }
  });

  return {
    allowed: false,
    reason: "authentication_required",
    userAction: result,
    redirectUrl
  };
}
