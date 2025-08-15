/**
 * 主题状态管理模块
 *
 * 管理应用的主题模式（明亮/暗黑）和主题色
 * 支持跟随系统主题和用户自定义设置
 *
 * @author guohaiyang 1517366319@qq.com
 * @description 主题相关的状态管理，包括暗黑模式和主题色切换
 */

// ===== 主题色选项配置 =====
export const themeColorOptions = [
  { name: "默认蓝", value: "blue", primary: "#035EFA" },
  { name: "活力橙", value: "orange", primary: "#FF7D00" },
  { name: "薄荷绿", value: "green", primary: "#07C160" },
  { name: "樱花粉", value: "pink", primary: "#FF69B4" },
  { name: "紫罗兰", value: "purple", primary: "#8A2BE2" },
  { name: "朱砂红", value: "red", primary: "#FF4757" }
];

/**
 * 主题状态管理 Store
 *
 * 管理以下状态：
 * - 主题模式（light/dark）
 * - 是否跟随系统主题
 * - 用户是否手动设置过主题
 * - 当前主题色
 * - 主题变量
 */
export const useThemeStore = defineStore("theme", {
  // ===== 状态定义 =====
  state: () => ({
    /** 当前主题模式 */
    theme: "light",

    /** 是否跟随系统主题 */
    followSystem: true,

    /** 用户是否手动设置过主题 */
    hasUserSet: false,

    /** 当前选中的主题色 */
    currentThemeColor: themeColorOptions[0],

    /** 是否显示主题色选择面板 */
    showThemeColorSheet: false,

    /** 主题相关的 CSS 变量 */
    themeVars: {
      // 暗黑模式背景色系列
      darkBackground: "#0f0f0f", // 最深背景色
      darkBackground2: "#1a1a1a", // 次深背景色
      darkBackground3: "#242424", // 中等背景色
      darkBackground4: "#2f2f2f", // 较浅背景色
      darkBackground5: "#3d3d3d", // 更浅背景色
      darkBackground6: "#4a4a4a", // 浅背景色
      darkBackground7: "#606060", // 最浅背景色

      // 暗黑模式文字色系列
      darkColor: "#ffffff", // 主要文字色
      darkColor2: "#e0e0e0", // 次要文字色
      darkColor3: "#a0a0a0", // 辅助文字色

      // 主题色
      colorTheme: themeColorOptions[0].primary
    }
  }),

  // ===== 计算属性 =====
  getters: {
    /**
     * 是否为暗黑模式
     * @param {Object} state - 状态对象
     * @returns {Boolean} 是否为暗黑模式
     */
    isDark: (state) => state.theme === "dark"
  },

  // ===== 操作方法 =====
  actions: {
    /**
     * 手动切换主题
     *
     * @param {String} mode - 主题模式，可选值：'light' | 'dark' | undefined
     *                       如果不传参数，则自动切换到相反的主题
     */
    toggleTheme(mode) {
      this.theme = mode || (this.theme === "light" ? "dark" : "light");
      this.hasUserSet = true; // 标记用户已手动设置
      this.followSystem = false; // 不再跟随系统
      this.setNavigationBarColor();
    },

    /**
     * 设置是否跟随系统主题
     *
     * @param {Boolean} follow - 是否跟随系统主题
     */
    setFollowSystem(follow) {
      this.followSystem = follow;
      if (follow) {
        this.hasUserSet = false;
        this.initTheme(); // 重新获取系统主题
      }
    },

    /**
     * 设置导航栏颜色
     * 根据当前主题模式设置导航栏的前景色和背景色
     */
    setNavigationBarColor() {
      uni.setNavigationBarColor({
        frontColor: this.theme === "light" ? "#000000" : "#ffffff",
        backgroundColor: this.theme === "light" ? "#ffffff" : "#000000"
      });
    },

    /**
     * 设置当前主题色
     *
     * @param {Object} color - 主题色对象
     * @param {String} color.name - 主题色名称
     * @param {String} color.value - 主题色值标识
     * @param {String} color.primary - 主题色十六进制值
     */
    setCurrentThemeColor(color) {
      this.currentThemeColor = color;
      this.themeVars.colorTheme = color.primary;
    },

    /**
     * 获取系统主题
     * 兼容不同平台的系统主题获取方式
     *
     * @returns {String} 系统主题模式 'light' | 'dark'
     */
    getSystemTheme() {
      try {
        // #ifdef MP-WEIXIN
        // 微信小程序使用 getAppBaseInfo
        const appBaseInfo = uni.getAppBaseInfo();
        if (appBaseInfo && appBaseInfo.theme) {
          return appBaseInfo.theme;
        }
        // #endif

        // #ifndef MP-WEIXIN
        // 其他平台使用 getSystemInfoSync
        const systemInfo = uni.getSystemInfoSync();
        if (systemInfo && systemInfo.theme) {
          return systemInfo.theme;
        }
        // #endif
      } catch (error) {
        console.warn("获取系统主题失败:", error);
      }
      return "light"; // 默认返回 light
    },

    /**
     * 初始化主题
     * 根据用户设置和系统主题确定最终的主题模式
     */
    initTheme() {
      // 如果用户已手动设置且不跟随系统，保持当前主题
      if (this.hasUserSet && !this.followSystem) {
        console.log("使用用户设置的主题:", this.theme);
        this.setNavigationBarColor();
        return;
      }

      // 获取系统主题
      const systemTheme = this.getSystemTheme();

      // 如果是首次启动或跟随系统，使用系统主题
      if (!this.hasUserSet || this.followSystem) {
        this.theme = systemTheme;
        if (!this.hasUserSet) {
          this.followSystem = true;
          console.log("首次启动，使用系统主题:", this.theme);
        } else {
          console.log("跟随系统主题:", this.theme);
        }
      }

      this.setNavigationBarColor();
    }
  }
});

// 外部使用的Store获取方法
export function useOutsideThemeStore() {
  return useThemeStore(piniaStore);
}
