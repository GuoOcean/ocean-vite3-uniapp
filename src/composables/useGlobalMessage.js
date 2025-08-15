/*
 * @Author: guohaiyang 1517366319@qq.com
 * @Date: 2025-08-15 12:49:01
 * @LastEditors: guohaiyang 1517366319@qq.com
 * @LastEditTime: 2025-08-15 13:02:32
 * @FilePath: /gc-new_media/src/composables/useGlobalMessage.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { defineStore } from "pinia";

export const useGlobalMessage = defineStore("global-message", {
  state: () => ({
    messageOptions: null,
    currentPage: ""
  }),
  actions: {
    show(option) {
      this.currentPage = getCurrentPath();
      this.messageOptions = {
        ...(CommonUtil.isString(option) ? { title: option } : option),
        cancelButtonProps: {
          round: false
        },
        confirmButtonProps: {
          round: false
        }
      };
    },
    alert(option) {
      const messageOptions = CommonUtil.deepMerge(
        { type: "alert" },
        CommonUtil.isString(option) ? { title: option } : option
      );
      messageOptions.showCancelButton = false;
      this.show(messageOptions);
    },
    confirm(option) {
      const messageOptions = CommonUtil.deepMerge(
        { type: "confirm" },
        CommonUtil.isString(option) ? { title: option } : option
      );
      messageOptions.showCancelButton = true;
      this.show(messageOptions);
    },
    prompt(option) {
      const messageOptions = CommonUtil.deepMerge(
        { type: "prompt" },
        CommonUtil.isString(option) ? { title: option } : option
      );
      messageOptions.showCancelButton = true;
      this.show(messageOptions);
    },
    close() {
      this.messageOptions = null;
      this.currentPage = "";
    }
  }
});
