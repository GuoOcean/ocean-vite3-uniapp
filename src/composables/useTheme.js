/**
 * 主题相关的组合式 API
 *
 * 提供主题切换、主题色选择等功能的组合式 API
 * 基于 Pinia store 进行状态管理
 *
 * @author guohaiyang 1517366319@qq.com
 * @description 主题功能的组合式 API，包括暗黑模式切换和主题色选择
 */

// ===== 核心依赖导入 =====
import { useOutsideThemeStore, themeColorOptions } from "@/store/modules/theme";

/**
 * 主题功能的组合式 API
 *
 * 提供完整的主题管理功能，包括：
 * - 主题模式切换（明亮/暗黑）
 * - 主题色选择
 * - 系统主题跟随
 * - 主题初始化
 *
 * @returns {Object} 主题相关的状态和方法
 */
export function useTheme() {
  // 获取主题 store 实例
  const store = useOutsideThemeStore();

  // 本地状态：主题色选择面板显示状态
  const showThemeColorSheet = ref(false);

  // ===== 主题模式相关方法 =====

  /**
   * 切换主题模式
   *
   * @param {String} mode - 主题模式，可选值：'light' | 'dark' | undefined
   *                       如果不传参数，则自动切换到相反的主题
   */
  function toggleTheme(mode) {
    store.toggleTheme(mode);
  }

  /**
   * 初始化主题
   * 根据用户设置和系统主题确定最终的主题模式
   */
  function initTheme() {
    store.initTheme();
  }

  // ===== 主题色相关方法 =====

  /**
   * 打开主题色选择面板
   */
  function openThemeColorPicker() {
    showThemeColorSheet.value = true;
  }

  /**
   * 关闭主题色选择面板
   */
  function closeThemeColorPicker() {
    showThemeColorSheet.value = false;
  }

  /**
   * 选择主题色
   *
   * @param {Object} option - 主题色选项
   * @param {String} option.name - 主题色名称
   * @param {String} option.value - 主题色值标识
   * @param {String} option.primary - 主题色十六进制值
   */
  function selectThemeColor(option) {
    store.setCurrentThemeColor(option);
    closeThemeColorPicker();
  }

  // ===== 生命周期处理 =====

  /**
   * 组件挂载前的初始化
   * - 初始化主题
   * - 监听系统主题变化（如果平台支持）
   */
  onBeforeMount(() => {
    initTheme();

    // 监听系统主题变化（仅在支持的平台）
    if (CommonUtil.isFunction(uni.onThemeChange)) {
      uni.onThemeChange((res) => {
        // 只有在跟随系统主题时才自动切换
        if (store.followSystem) {
          toggleTheme(res.theme);
        }
      });
    }
  });

  /**
   * 组件卸载时的清理
   * - 移除系统主题变化监听
   */
  onUnmounted(() => {
    if (CommonUtil.isFunction(uni.offThemeChange)) {
      uni.offThemeChange((res) => {
        toggleTheme(res.theme);
      });
    }
  });

  // ===== 返回响应式状态和方法 =====
  return {
    // 响应式状态
    theme: computed(() => store.theme), // 当前主题模式
    followSystem: computed(() => store.followSystem), // 是否跟随系统主题
    hasUserSet: computed(() => store.hasUserSet), // 用户是否手动设置过主题
    currentThemeColor: computed(() => store.currentThemeColor), // 当前主题色
    themeVars: computed(() => store.themeVars), // 主题变量
    showThemeColorSheet, // 主题色选择面板显示状态

    // 静态数据
    themeColorOptions, // 主题色选项列表

    // 方法
    initTheme, // 初始化主题
    toggleTheme, // 切换主题模式
    setFollowSystem: store.setFollowSystem, // 设置是否跟随系统主题
    openThemeColorPicker, // 打开主题色选择面板
    closeThemeColorPicker, // 关闭主题色选择面板
    selectThemeColor // 选择主题色
  };
}
