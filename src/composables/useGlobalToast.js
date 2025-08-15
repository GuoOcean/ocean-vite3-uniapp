import { defineStore } from "pinia";

const defaultOptions = {
  duration: 2000,
  show: false
};

export const useGlobalToast = defineStore("global-toast", {
  state: () => ({
    toastOptions: defaultOptions,
    currentPage: ""
  }),
  getters: {},
  actions: {
    // 打开Toast
    show(option) {
      this.currentPage = getCurrentPath();
      const options = CommonUtil.deepMerge(
        defaultOptions,
        typeof option === "string" ? { msg: option } : option
      );
      this.toastOptions = CommonUtil.deepMerge(options, {
        show: true,
        position: options.position || "middle"
      });
    },
    // 成功提示
    success(option) {
      this.show(
        CommonUtil.deepMerge(
          {
            iconName: "success",
            duration: 1500
          },
          typeof option === "string" ? { msg: option } : option
        )
      );
    },
    // 关闭提示
    error(option) {
      this.show(
        CommonUtil.deepMerge(
          {
            iconName: "error",
            direction: "vertical"
          },
          typeof option === "string" ? { msg: option } : option
        )
      );
    },
    // 常规提示
    info(option) {
      this.show(
        CommonUtil.deepMerge(
          {
            iconName: "info"
          },
          typeof option === "string" ? { msg: option } : option
        )
      );
    },
    // 警告提示
    warning(option) {
      this.show(
        CommonUtil.deepMerge(
          {
            iconName: "warning"
          },
          typeof option === "string" ? { msg: option } : option
        )
      );
    },
    // 关闭Toast
    close() {
      this.toastOptions = defaultOptions;
      this.currentPage = "";
    }
  }
});
