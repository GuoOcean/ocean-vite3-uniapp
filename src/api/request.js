/*
 * @Author: guohaiyang 1517366319@qq.com
 * @Date: 2025-07-17 14:17:21
 * @LastEditors: guohaiyang 1517366319@qq.com
 * @LastEditTime: 2025-07-18 17:06:07
 * @FilePath: /mall-wechat/src/api/request.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
/**
 * API 请求封装模块
 *
 * 基于 axios 和 UniApp 适配器的网络请求封装
 * 提供统一的请求配置和错误处理
 *
 * @author guohaiyang 1517366319@qq.com
 * @description 统一的 HTTP 请求封装，支持 UniApp 多端
 */

// ===== 核心依赖导入 =====
import { service } from "./service"; // axios 服务实例
import configOptions from "../config"; // 项目配置

/**
 * 创建请求函数
 *
 * 基于传入的 service 实例创建一个请求函数
 * 自动合并默认配置和用户自定义配置
 *
 * @param {Object} service - axios 服务实例
 * @returns {Function} 请求函数
 */
function createRequest(service) {
  /**
   * 统一请求方法
   *
   * @param {Object} config - 请求配置
   * @param {String} config.url - 请求地址
   * @param {String} config.method - 请求方法 (GET, POST, PUT, DELETE 等)
   * @param {Object} config.data - 请求数据 (POST/PUT 请求体)
   * @param {Object} config.params - URL 参数 (GET 请求参数)
   * @param {Object} config.headers - 自定义请求头
   * @returns {Promise} axios 请求 Promise
   *
   * @example
   * // GET 请求
   * request({
   *   url: '/api/users',
   *   method: 'GET',
   *   params: { page: 1, size: 10 }
   * })
   *
   * // POST 请求
   * request({
   *   url: '/api/users',
   *   method: 'POST',
   *   data: { name: '张三', age: 25 }
   * })
   */
  function request(config) {
    // 默认请求配置
    const configDefault = {
      baseURL: configOptions.network.default.baseURL, // API 基础地址
      timeout: configOptions.network.default.requestTimeout, // 请求超时时间
      headers: {
        "Content-Type": configOptions.network.default.contentType // 默认内容类型
      }
    };

    // 合并默认配置和用户配置
    // 用户配置会覆盖默认配置
    const requestConfig = Object.assign(configDefault, config);

    // 发起请求
    return service(requestConfig);
  }

  return request;
}

/**
 * 导出统一的请求实例
 *
 * 使用方式：
 * import { request } from '@/api/request'
 *
 * request({
 *   url: '/api/endpoint',
 *   method: 'GET'
 * }).then(res => {
 *   console.log(res)
 * })
 */
export const request = createRequest(service);
