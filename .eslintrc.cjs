/**
 * ESLint 配置文件
 *
 * 针对 UniApp + Vue3 + Vite + Pinia 项目的 ESLint 规则配置
 * 集成 Prettier、Vue3、TypeScript 等相关规则
 *
 * @author guohaiyang 1517366319@qq.com
 * @description ESLint 代码质量检查配置，支持 Vue3 和 UniApp 开发
 * @see https://eslint.org/docs/user-guide/configuring/
 */

// 导入自动导入的全局变量配置
const autoImport = require("./.eslintrc-auto-import.json");

module.exports = {
  // ===== 环境配置 =====
  env: {
    browser: true, // 浏览器环境
    es2021: true, // 支持 ES2021 语法
    node: true // Node.js 环境
  },

  // ===== 继承的配置 =====
  extends: [
    "eslint:recommended", // ESLint 推荐规则
    "plugin:vue/vue3-recommended", // Vue3 推荐规则（支持多根元素）
    "plugin:import/recommended", // import/export 语法检查
    "standard", // JavaScript Standard Style
    "prettier", // Prettier 规则（关闭与 Prettier 冲突的规则）
    "plugin:prettier/recommended" // 启用 Prettier 插件
  ],

  // ===== 忽略的文件和目录 =====
  ignorePatterns: [
    "**/uni_modules/**", // UniApp 插件目录
    "**/node_modules/**", // 依赖包目录
    "**/dist/**", // 构建输出目录
    "**/build/**", // 构建目录
    "**/.nuxt/**", // Nuxt 构建目录
    "**/coverage/**", // 测试覆盖率目录
    "**/*.scss", // 忽略所有 SCSS 文件
    "**/*.css", // 忽略所有 CSS 文件
    "**/*.d.ts", // 忽略 TypeScript 声明文件
    "**/uni.scss", // 忽略 UniApp 样式文件
    "**/src/styles/**" // 忽略样式目录
  ],

  // ===== 特殊文件配置 =====
  overrides: [
    {
      env: {
        node: true
      },
      files: [".eslintrc.{js,cjs}"],
      parserOptions: {
        sourceType: "script"
      }
    }
  ],

  // ===== 解析器选项 =====
  parserOptions: {
    ecmaVersion: "latest", // 使用最新的 ECMAScript 版本
    sourceType: "module", // 使用 ES 模块
    parser: "@babel/eslint-parser", // 使用 Babel 解析器
    requireConfigFile: false, // 不需要 Babel 配置文件
    allowImportExportEverywhere: true // 允许在任何地方使用 import/export
  },

  // ===== 插件配置 =====
  plugins: [
    "vue", // Vue.js 插件
    "prettier" // Prettier 插件
  ],

  // ===== 规则配置 =====
  rules: {
    // ===== Prettier 相关规则 =====
    "prettier/prettier": "error", // 启用 Prettier 自动修复功能

    // ===== Import 相关规则 =====
    "import/no-unresolved": "off", // 关闭未解析导入检查（UniApp 特殊路径）
    "import/extensions": "off", // 关闭文件扩展名检查
    "import/prefer-default-export": "off", // 允许非默认导出
    "import/no-extraneous-dependencies": "off", // 关闭外部依赖检查

    // ===== Vue 相关规则 =====
    "vue/multi-word-component-names": "off", // 允许单词组件名
    "vue/no-multiple-template-root": "off", // 允许多个根元素（Vue3）
    "vue/no-v-model-argument": "off", // 允许 v-model 参数（Vue3）
    "vue/valid-template-root": "off", // 关闭模板根元素验证（支持 Vue3 Fragment）
    "vue/no-v-for-template-key-on-child": "off", // 允许在 v-for 的子元素上使用 key（Vue3）

    // ===== JavaScript 基础规则 =====
    "no-console": "off", // 允许使用 console
    "no-debugger": "warn", // 警告使用 debugger
    "no-unused-vars": "off", // 关闭未使用变量检查（auto-import 会导致误报）
    "no-undef": "off", // 关闭未定义变量检查（auto-import 处理）
    "no-use-before-define": "off", // 允许在定义前使用
    "no-plusplus": "off", // 允许使用 ++ 和 --
    "no-shadow": "off", // 允许变量遮蔽
    "no-underscore-dangle": "off", // 允许下划线开头的变量名
    "no-param-reassign": "off", // 允许参数重新赋值

    // ===== 代码风格规则 =====
    "prefer-const": "warn", // 建议使用 const
    "prefer-template": "warn", // 建议使用模板字符串
    "object-shorthand": "warn", // 建议使用对象简写
    "arrow-spacing": "error", // 箭头函数空格
    "comma-dangle": ["error", "never"], // 禁止使用尾逗号
    quotes: ["error", "double"], // 强制使用双引号
    semi: ["error", "always"], // 强制使用分号

    // ===== 自定义规则配置 =====
    eqeqeq: "off", // 关闭强制使用 === 和 !== 的规则
    camelcase: "off", // 关闭强制骆驼拼写法命名约定
    "array-callback-return": "off", // 关闭强制数组方法的回调函数中需要有return语句的规则
    "no-void": "off" // 允许使用 void 操作符
  },

  // ===== 全局变量配置 =====
  globals: {
    // UniApp 相关全局变量
    uni: true, // UniApp API
    UniApp: true, // UniApp 类型
    wx: true, // 微信小程序 API
    WechatMiniprogram: true, // 微信小程序类型
    getCurrentPages: true, // 获取当前页面栈
    getApp: true, // 获取应用实例

    // 页面和应用生命周期
    Page: true, // 页面构造器
    App: true, // 应用构造器
    Component: true, // 组件构造器

    // 工具类型
    NodeJS: true, // Node.js 类型
    UniHelper: true, // UniHelper 工具

    // 国际化
    $t: true, // 国际化函数

    // 自动导入的全局变量（来自 unplugin-auto-import）
    ...autoImport.globals
  }
};
