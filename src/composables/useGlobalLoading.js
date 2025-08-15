/*
 * @Author: weisheng
 * @Date: 2025-04-18 10:46:28
 * @LastEditTime: 2025-06-14 21:24:21
 * @LastEditors: weisheng
 * @Description:
 * @FilePath: /wot-demo/src/composables/useGlobalLoading.js
 * 记得注释
 */
import { defineStore } from "pinia";

const defaultOptions = {
  show: false
};

export const useGlobalLoading = defineStore("global-loading", {
  state: () => ({
    loadingOptions: defaultOptions,
    currentPage: ""
  }),
  getters: {},
  actions: {
    // 加载提示
    loading(option) {
      this.currentPage = getCurrentPath();
      this.loadingOptions = CommonUtil.deepMerge(
        {
          iconName: "loading",
          duration: 0,
          cover: true,
          position: "middle",
          show: true
        },
        typeof option === "string" ? { msg: option } : option
      );
    },
    // 关闭Toast
    close() {
      this.loadingOptions = defaultOptions;
      this.currentPage = "";
    }
  }
});
