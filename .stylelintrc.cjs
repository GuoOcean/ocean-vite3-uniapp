/*
 * @Author: guohaiyang 1517366319@qq.com
 * @Date: 2025-07-17 14:17:21
 * @LastEditors: guohaiyang 1517366319@qq.com
 * @LastEditTime: 2025-07-18 16:07:48
 * @FilePath: /mall-wechat/.stylelintrc.cjs
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
module.exports = {
  root: true,
  extends: [
    "stylelint-config-standard",
    "stylelint-config-standard-scss", // tips: 本插件也可以替换成 stylelint-config-recommended-scss
    "stylelint-config-recommended-vue/scss",
    "stylelint-config-html/vue",
    "stylelint-config-recess-order",
  ],
  overrides: [
    // 扫描 .vue/html 文件中的<style>标签内的样式
    {
      files: ["**/*.{vue,html}"],
      customSyntax: "postcss-html",
    },
    {
      files: ["**/*.{css,scss}"],
      customSyntax: "postcss-scss",
    },
  ],
  // 自定义规则
  rules: {
    // ===== 基础规则放宽 =====
    "block-no-empty": null, // 允许空的 CSS 块（如占位符样式）
    "no-empty-source": null, // 允许空的样式文件
    "comment-empty-line-before": "never", // 注释前不需要空行

    // ===== 伪类和选择器规则 =====
    // 允许 global 、export 、v-deep等伪类
    "selector-pseudo-class-no-unknown": [
      true,
      {
        ignorePseudoClasses: ["global", "export", "v-deep", "deep"],
      },
    ],

    // ===== 单位和类型规则 =====
    // 允许 rpx 单位（UniApp 专用）
    "unit-no-unknown": [
      true,
      {
        ignoreUnits: ["rpx"],
      },
    ],

    // 处理小程序 page 标签不认识的问题
    "selector-type-no-unknown": [
      true,
      {
        ignoreTypes: ["page"],
      },
    ],

    // ===== 代码风格规则（与 Prettier 协调） =====
    "declaration-empty-line-before": "never", // 声明前不需要空行
    "rule-empty-line-before": ["always", { except: ["first-nested"] }], // 规则前需要空行，除了第一个嵌套规则

    // ===== 属性顺序规则（禁用严格排序） =====
    "order/properties-order": null, // 禁用属性顺序检查
    "order/properties-alphabetical-order": null, // 禁用字母顺序检查
    "declaration-block-no-redundant-longhand-properties": null, // 允许使用长属性名而不是简写
  },
  ignoreFiles: [
    "node_modules/**/*",
    "dist/**/*",
    "build/**/*",
    "src/uni_modules/**/*",
    "**/*.min.css",
    "**/*.js",
    "**/*.jsx",
    "**/*.ts",
    "**/*.tsx",
    "**/*.json",
  ],
};
