/**
 * UnoCSS 配置文件 - UniApp 商城项目
 *
 * UnoCSS 是一个即时的原子化 CSS 引擎，类似于 Tailwind CSS
 * 本配置针对 UniApp 多端开发进行了优化
 *
 * @description 原子化 CSS 框架配置，支持多端开发
 * @author 项目团队
 */

// ===== 核心依赖导入 =====
import { presetUni } from "@uni-helper/unocss-preset-uni"; // UniApp 专用预设
import {
  defineConfig, // 配置定义函数
  presetIcons, // 图标预设
  presetAttributify, // 属性化预设
  transformerDirectives, // 指令转换器
  transformerVariantGroup, // 变体组转换器
} from "unocss";

/**
 * UnoCSS 配置导出
 *
 * 配置包含预设、转换器、快捷方式、自定义规则和主题
 */
export default defineConfig({
  // ===== 预设配置 =====
  presets: [
    /**
     * UniApp 专用预设
     * 提供 UniApp 多端兼容的原子化 CSS 类
     * 自动处理 rpx 单位转换和平台差异
     */
    presetUni(),

    /**
     * 图标预设配置
     * 支持使用 Iconify 图标库中的图标
     * 用法: <div class="i-carbon-home"></div>
     */
    presetIcons({
      scale: 1.2, // 图标缩放比例，1.2 表示放大 20%
      warn: true, // 当图标不存在时显示警告
      extraProperties: {
        // 图标的额外 CSS 属性
        display: "inline-block", // 设置为行内块元素
        "vertical-align": "middle", // 垂直居中对齐
      },
    }),

    /**
     * 属性化预设
     * 支持将 CSS 类写成 HTML 属性的形式
     * 例如: <div bg="red-500" text="white center">内容</div>
     * 等价于: <div class="bg-red-500 text-white text-center">内容</div>
     */
    presetAttributify({
      ignoreAttributes: [
        "color", // 忽略 color 属性，避免与组件库的 color 属性冲突
        // 可以添加更多需要忽略的属性
      ],
    }),
  ],

  // ===== 转换器配置 =====
  transformers: [
    /**
     * 指令转换器
     * 启用 CSS 指令功能，支持:
     * - @apply: 应用其他 CSS 类
     * - @screen: 响应式断点
     * - theme(): 访问主题变量
     *
     * 用法示例:
     * .custom-button {
     *   @apply bg-blue-500 text-white px-4 py-2 rounded;
     * }
     */
    transformerDirectives(),

    /**
     * 变体组转换器
     * 支持 CSS 类的分组语法，减少重复代码
     *
     * 用法示例:
     * <div class="hover:(bg-gray-400 font-medium) font-(light mono)">
     *   等价于: hover:bg-gray-400 hover:font-medium font-light font-mono
     * </div>
     */
    transformerVariantGroup(),
  ],

  // ===== 快捷方式配置 =====
  shortcuts: [
    {
      /**
       * 自定义快捷方式
       * 将常用的 CSS 类组合定义为简短的别名
       */
      center: "flex justify-center items-center", // 水平垂直居中布局
    },
  ],

  // ===== 自定义规则 =====
  rules: [
    /**
     * 安全区域内边距规则
     * 适配 iPhone X 等有刘海屏的设备
     * 使用 CSS 环境变量 env() 获取安全区域尺寸
     */
    [
      "p-safe", // 类名
      {
        // 四个方向的安全区域内边距
        padding:
          "env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)",
      },
    ],

    /**
     * 顶部安全区域内边距
     * 用法: <div class="pt-safe">内容</div>
     */
    ["pt-safe", { "padding-top": "env(safe-area-inset-top)" }],

    /**
     * 底部安全区域内边距
     * 用法: <div class="pb-safe">内容</div>
     */
    ["pb-safe", { "padding-bottom": "env(safe-area-inset-bottom)" }],
  ],

  // ===== 主题配置 =====
  theme: {
    /**
     * 颜色主题配置
     * 扩展默认的颜色调色板
     */
    colors: {
      /**
       * 主题色配置
       * 使用 CSS 变量，支持动态主题切换
       * 用法: text-primary, bg-primary, border-primary
       */
      primary: "var(--wot-color-theme, #0957DE)", // 默认值为蓝色
    },

    /**
     * 字体大小配置
     * 扩展默认的字体大小选项，使用 rpx 单位适配移动端
     */
    fontSize: {
      /**
       * 超小字体配置
       * 数组格式: [字体大小, 行高]
       */
      "2xs": ["20rpx", "28rpx"], // 用法: text-2xs
      "3xs": ["18rpx", "26rpx"], // 用法: text-3xs
    },
  },
});
