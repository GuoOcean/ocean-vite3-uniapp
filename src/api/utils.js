/*
 * @Author: guohaiyang 1517366319@qq.com
 * @Date: 2025-07-18 09:57:50
 * @LastEditors: guohaiyang 1517366319@qq.com
 * @LastEditTime: 2025-08-15 17:29:09
 * @FilePath: /mall-wechat/src/api/utils.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */

import { piniaStore } from "@/store";
import { useGlobalToast } from "@/composables/useGlobalToast";
const { error: toastError } = useGlobalToast(piniaStore);
// 请求状态错误
export const httpLogError = (error, msg) => {
  error.message = msg;
  toastError(msg);
};

// api请求错误
export const requestError = (response) => {
  return new Promise((resolve, reject) => {
    const { data } = response;
    const msg = `api请求出错 ${response.config.url}：${data.message}`;
    toastError(msg);
    reject(data);
  });
};
