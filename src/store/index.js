/*
 * @Author: guohaiyang 1517366319@qq.com
 * @Date: 2025-07-17 15:26:11
 * @LastEditors: guohaiyang 1517366319@qq.com
 * @LastEditTime: 2025-07-18 14:47:36
 * @FilePath: /mall-wechat/src/store/index.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { createPinia } from "pinia";
import { createPersistedState } from "pinia-plugin-persistedstate"; // 数据持久化

export const piniaStore = createPinia();
piniaStore.use(
  createPersistedState({
    storage: {
      getItem: uni.getStorageSync,
      setItem: uni.setStorageSync
    }
  })
);

export function setupStore(app) {
  app.use(piniaStore);
}
