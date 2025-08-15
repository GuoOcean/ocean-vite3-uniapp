/*
 * @Author: guohaiyang 1517366319@qq.com
 * @Date: 2025-07-18 10:04:11
 * @LastEditors: guohaiyang 1517366319@qq.com
 * @LastEditTime: 2025-07-18 10:05:32
 * @FilePath: /mall-wechat/src/config/net.config.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
/**
 * @description 导出网络配置
 **/
export default {
  // 支持多环境接口地址配置的方法
  // 开发环境去.env.development改，生产环境去.env.production改，测试环境去.env.test改
  baseURL: `${import.meta.env.VITE_APP_API_BASEURL}`,
  // 配后端数据的接收方式application/json;charset=UTF-8 或 application/x-www-form-urlencoded;charset=UTF-8
  contentType: "application/json;charset=UTF-8",
  // 最长请求时间
  requestTimeout: 15000
};
