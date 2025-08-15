/**
 * Axios 服务实例创建模块
 *
 * 基于 axios 创建适配 UniApp 的 HTTP 服务实例
 * 包含请求/响应拦截器，统一处理认证、错误等逻辑
 *
 * @description UniApp 多端兼容的 axios 服务封装
 */

// ===== 核心依赖导入 =====
import axios from "axios"; // HTTP 请求库
import { createUniAppAxiosAdapter } from "@uni-helper/axios-adapter"; // UniApp 适配器
import { httpLogError, requestError } from "./utils"; // 工具函数
import { handleApiAuthError, getCurrentPageUrl } from "@/router/auth"; // 认证处理函数
import { useOutsideUserStore } from "@/store/modules/user"; // 导入用户仓库

/**
 * 不需要显示加载提示的API接口列表
 *
 * 在这个数组中添加的URL路径将不会触发 uni.showLoading
 * 支持完整路径匹配和部分路径匹配
 */
const NO_LOADING_APIS = [
  "/chat/unreadCount" // 获取未读消息数量
];

/**
 * 检查当前请求是否需要显示加载提示
 *
 * @param {string} url - 请求的URL
 * @returns {boolean} true: 需要显示加载提示, false: 不需要显示
 */
function shouldShowLoading(url) {
  if (!url) return true;

  // 检查URL是否在不显示加载提示的列表中
  return !NO_LOADING_APIS.some((api) => url.includes(api));
}

/**
 * 创建 axios 服务实例
 *
 * 配置 UniApp 适配器和请求/响应拦截器
 *
 * @returns {Object} 配置好的 axios 实例
 */
export function createService() {
  // 创建 axios 实例，使用 UniApp 适配器
  // 适配器确保 axios 在各个平台（H5、小程序、App）正常工作
  const request = axios.create({
    adapter: createUniAppAxiosAdapter()
  });

  /**
   * 请求拦截器
   *
   * 在请求发送前进行统一处理：
   * - 添加认证 token
   * - 设置请求头
   * - 请求参数处理
   * - 请求日志记录
   */
  request.interceptors.request.use(
    (config) => {
      // 根据配置决定是否显示加载提示
      if (shouldShowLoading(config.url)) {
        uni.showLoading({
          title: "加载中...",
          mask: true
        });
      }
      // TODO: 在这里可以添加以下功能：
      // 1. 从 store 获取 token 并添加到请求头
      // 2. 显示加载提示
      // 3. 请求参数格式化
      // 4. 请求日志记录

      // 示例：添加 token
      const userStore = useOutsideUserStore();
      const { token } = storeToRefs(userStore);
      if (token.value) {
        config.headers.Authorization = `Bearer ${token.value}`;
      }

      return config;
    },
    (error) => {
      // 请求错误时隐藏加载提示（如果之前显示了的话）
      if (shouldShowLoading(error.config?.url)) {
        uni.hideLoading();
      }
      // 请求错误处理
      console.error("[Request Error]", error);
      return Promise.reject(error);
    }
  );
  /**
   * 响应拦截器
   *
   * 统一处理响应数据和错误：
   * - 根据业务状态码处理响应
   * - 自动处理 token 过期
   * - 统一错误提示
   * - 数据格式化
   */
  request.interceptors.response.use(
    (response) => {
      // 隐藏加载提示（如果之前显示了的话）
      if (shouldShowLoading(response.config?.url)) {
        uni.hideLoading();
      }
      // 获取响应数据
      const dataAxios = response.data;

      // 解构业务状态码和数据
      // 这个状态码是和后端约定的业务状态码，不是 HTTP 状态码
      const { code, data } = dataAxios;

      // 如果没有业务状态码，直接返回原始数据
      // 适用于一些第三方 API 或特殊接口
      if (code === undefined) {
        return dataAxios;
      } else {
        // 根据业务状态码进行处理
        // 目前和后端约定状态码为字符串，强制转换确保类型一致
        switch (`${code}`) {
          // 成功状态码
          case "200":
            // 请求成功，返回业务数据
            return dataAxios;

          // 客户端错误
          case "400":
            // 请求参数错误等
            return requestError(response);

          // Token 过期
          case "400001004":
          case "401":
            // Token 过期或无效，使用统一认证处理
            handleApiAuthError({ response }, { currentUrl: getCurrentPageUrl() });
            return Promise.reject(dataAxios);

          default:
            // 其他业务错误
            return requestError(response);
        }
      }
    },
    async (error) => {
      // 隐藏加载提示（如果之前显示了的话）
      if (shouldShowLoading(error.config?.url)) {
        uni.hideLoading();
      }
      // 记录错误信息，便于调试
      console.error("[Response Error]", error);

      // 获取 HTTP 状态码
      const status = error.response?.status;

      // 根据 HTTP 状态码进行错误处理
      switch (status) {
        // 网络错误或跨域问题
        case undefined:
        case null:
          // 通常是网络连接问题、跨域或服务器无响应
          httpLogError(error, "网络错误或跨域");
          break;

        // 4xx 客户端错误
        case 400:
          // 请求语法错误或参数错误
          httpLogError(error, "请求错误");
          break;
        case 401:
          // 未授权，需要登录 - 使用统一认证处理
          await handleApiAuthError(error, {
            currentUrl: getCurrentPageUrl()
          });
          break;
        case 403:
          // 已登录但权限不足
          httpLogError(error, "拒绝访问");
          break;
        case 404:
          // 请求的资源不存在
          httpLogError(error, `请求地址出错: ${error.response.config.url}`);
          break;
        case 408:
          // 请求超时
          httpLogError(error, "请求超时");
          break;

        // 5xx 服务器错误
        case 500:
          // 服务器内部错误
          httpLogError(error, "服务器内部错误");
          break;
        case 501:
          // 服务器不支持请求的功能
          httpLogError(error, "服务未实现");
          break;
        case 502:
          // 网关错误
          httpLogError(error, "网关错误");
          break;
        case 503:
          // 服务不可用（通常是临时的）
          httpLogError(error, "服务不可用");
          break;
        case 504:
          // 网关超时
          httpLogError(error, "网关超时");
          break;
        case 505:
          // HTTP 版本不受支持
          httpLogError(error, "HTTP版本不受支持");
          break;

        default:
          // 其他未知错误
          httpLogError(error, "请求错误");
          break;
      }

      // 返回 rejected Promise，让调用方可以捕获错误
      return Promise.reject(error);
    }
  );

  // 返回配置好的 axios 实例
  return request;
}

/**
 * 导出默认的服务实例
 *
 * 这是一个已经配置好拦截器的 axios 实例
 * 可以直接用于发起 HTTP 请求
 */
export const service = createService();
