/*
 * @Author: guohaiyang 1517366319@qq.com
 * @Date: 2025-05-22 16:12:13
 * @LastEditors: guohaiyang 1517366319@qq.com
 * @LastEditTime: 2025-07-18 17:35:58
 * @FilePath: /gc-middleground_1/src/api/config/servicePort.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
// * 后端接口请求地址1服务
const BASEURL1 = {
  dev: "/distribution",
  test: "/distribution",
  gray: "/distribution",
  prod: "/distribution"
};
// * 后端接口请求地址2服务(中台服务)
const BASEURL2 = {
  dev: "/system",
  test: "/system",
  gray: "/system",
  prod: "/system"
};
// * 后端接口请求地址1服务
const BASEURL3 = {
  dev: "/distribution-config",
  test: "/distribution-config",
  gray: "/distribution-config",
  prod: "/distribution-config"
};
export const PORT = BASEURL1[import.meta.env.VITE_APP_MODE];
export const PORT2 = BASEURL2[import.meta.env.VITE_APP_MODE];
export const PORT3 = BASEURL3[import.meta.env.VITE_APP_MODE];
