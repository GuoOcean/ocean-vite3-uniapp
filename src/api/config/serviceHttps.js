/**
 * HTTP 请求方法封装
 *
 * 基于统一的 request 函数，封装常用的 HTTP 方法
 * 提供更简洁的 API 调用方式
 *
 * @author guohaiyang 1517366319@qq.com
 * @description HTTP 请求方法的便捷封装，支持 GET、POST、PUT、DELETE
 */

// ===== 核心依赖导入 =====
import { request } from "@/api/request";

/**
 * GET 请求封装
 *
 * @param {String} url - 请求地址
 * @param {Object} params - URL 查询参数
 * @param {Object} config - 额外的请求配置
 * @returns {Promise} 请求 Promise
 *
 * @example
 * get('/api/users', { page: 1, size: 10 })
 */

const get = (url, params = {}, config = {}) => {
  return request({
    url,
    method: "GET",
    params,
    ...config
  });
};

/**
 * POST 请求封装
 *
 * @param {String} url - 请求地址
 * @param {Object} data - 请求体数据
 * @param {Object} config - 额外的请求配置
 * @returns {Promise} 请求 Promise
 *
 * @example
 * post('/api/users', { name: '张三', age: 25 })
 */
const post = (url, data = {}, config = {}) => {
  return request({
    url,
    method: "POST",
    data,
    ...config
  });
};

/**
 * PUT 请求封装
 *
 * @param {String} url - 请求地址
 * @param {Object} data - 请求体数据
 * @param {Object} config - 额外的请求配置
 * @returns {Promise} 请求 Promise
 *
 * @example
 * put('/api/users/1', { name: '李四', age: 30 })
 */
const put = (url, data = {}, config = {}) => {
  return request({
    url,
    method: "PUT",
    data,
    ...config
  });
};

/**
 * DELETE 请求封装
 *
 * @param {String} url - 请求地址
 * @param {Object} data - 请求体数据（可选）
 * @param {Object} config - 额外的请求配置
 * @returns {Promise} 请求 Promise
 *
 * @example
 * del('/api/users/1')
 * // 或者带数据的删除
 * del('/api/users/batch', { ids: [1, 2, 3] })
 */
const del = (url, data = {}, config = {}) => {
  return request({
    url,
    method: "DELETE",
    data,
    ...config
  });
};

// const fetch = (url, data = {}, config = {}) => {
//   return request({
//     url,
//     method: "POST",
//     headers: {
//       Authorization: `Bearer ${token}`,
//       ...config.headers,
//       "Content-Type": "application/json"
//     }, // 必须显式指定 JSON 格式},
//     data,
//     ...config
//   });
// };

// ===== 导出 HTTP 方法 =====
export { get, post, put, del };

// ===== 默认导出（可选） =====
export default {
  get,
  post,
  put,
  delete: del
};
